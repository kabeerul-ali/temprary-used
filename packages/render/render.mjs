import {chromium} from 'playwright';
import {spawn,execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdir,rename,rm,writeFile,appendFile,stat,open} from 'node:fs/promises';
import {once} from 'node:events';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {previewDocument} from '../canvas-runtime/preview.mjs';
import {prepareVoices} from '../voice/fish.mjs';
const exec=promisify(execFile);
export async function renderProject(project,{dir,signal,onProgress=()=>{},onVoiceProgress=()=>{},env=process.env}){
 const [width,height]=project.video==='short'?[1080,1920]:[1920,1080],fps=Number(env.RENDER_FPS||30),total=Math.ceil(project.duration*fps);
 if(![15,24,30].includes(fps))throw Error('RENDER_FPS must be 15, 24 or 30');
 await mkdir(dir,{recursive:true});const id=randomUUID(),tmp=path.join(dir,id+'.tmp.mp4'),output=path.join(dir,id+'.mp4');
 const voiceDir=path.join(dir,'voice-work',id),voiceController=new AbortController();const voiceSignal=signal?AbortSignal.any([signal,voiceController.signal]):voiceController.signal;
 const voiceTask=prepareVoices(project,{cacheDir:voiceDir,env,signal:voiceSignal,onVoiceProgress});voiceTask.catch(()=>{});
 const webm=path.join(dir,id+'.webm'),recording=webm+'.tmp';
 let browser,encoder,done;const converted=path.join(dir,id+'.converted.mp4');
 const abort=()=>{encoder?.kill();browser?.close().catch(()=>{})};
 signal?.addEventListener('abort',abort,{once:true});
 try{
 signal?.throwIfAborted();
 browser=await chromium.launch({headless:true,chromiumSandbox:true});
 const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,serviceWorkers:'block'});
 await context.route('**/*',route=>route.abort());
 const page=await context.newPage();page.setDefaultTimeout(10000);
 await page.setContent(previewDocument(project,'render'),{waitUntil:'load',timeout:10000});
 await page.evaluate(()=>{if(typeof window.renderFrame!=='function')throw Error('Missing renderFrame');});
 await writeFile(recording,Buffer.alloc(0));
 await page.exposeFunction('writeRecordingChunk',async b64=>{signal?.throwIfAborted();await appendFile(recording,Buffer.from(b64,'base64'));});
 await page.exposeFunction('recordProgress',seconds=>onProgress({stage:'recording',frames:Math.min(total,Math.floor(seconds*fps)),total}));
 await page.evaluate(async ({duration,fps})=>{
 const canvas=document.querySelector('canvas');await window.renderFrame(0);
 const stream=canvas.captureStream(fps);
 const audio=new AudioContext(),destination=audio.createMediaStreamDestination();
 await audio.resume();
 if(typeof window.scheduleAudio==='function'){const connect=AudioNode.prototype.connect;AudioNode.prototype.connect=function(target,...args){return connect.call(this,target===audio.destination?destination:target,...args)};await window.scheduleAudio(audio,duration,destination);}
 if(typeof window.scheduleAudio==='function')destination.stream.getAudioTracks().forEach(track=>stream.addTrack(track));
 const mimeType=(stream.getAudioTracks().length?['video/webm;codecs=vp8,opus','video/webm']:['video/webm;codecs=vp8','video/webm']).find(t=>MediaRecorder.isTypeSupported(t));if(!mimeType)throw Error('WebM recording unavailable');
 const recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:5000000});
 let writes=Promise.resolve(),raf,timer;
 try{await new Promise((resolve,reject)=>{recorder.onerror=e=>reject(e.error||Error('Recorder failed'));recorder.ondataavailable=e=>{if(e.data.size)writes=writes.then(async()=>{const a=new Uint8Array(await e.data.arrayBuffer());let parts=[];for(let i=0;i<a.length;i+=16384)parts.push(String.fromCharCode(...a.subarray(i,i+16384)));await window.writeRecordingChunk(btoa(parts.join('')))});writes.catch(reject)};recorder.onstop=()=>writes.then(resolve,reject);recorder.start(1000);const start=performance.now();let last=-1;const tick=async()=>{try{const t=Math.min(duration,(performance.now()-start)/1000);await window.renderFrame(t);if(Math.floor(t)!==last){last=Math.floor(t);await window.recordProgress(t)}if(t<duration)raf=requestAnimationFrame(tick);else if(recorder.state==='recording'){recorder.requestData();setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},150)}}catch(e){reject(e)}};raf=requestAnimationFrame(tick);timer=setTimeout(()=>reject(Error('Recording timed out')),duration*1000+15000);});}finally{clearTimeout(timer);cancelAnimationFrame(raf);if(recorder.state==='recording')recorder.stop();stream.getTracks().forEach(t=>t.stop());await audio.close();}
 },{duration:project.duration,fps});
 const size=(await stat(recording)).size;
 const handle=await open(recording,'r');const header=Buffer.alloc(4);try{await handle.read(header,0,4,0)}finally{await handle.close()}
 if(size<128||header.toString('hex')!=='1a45dfa3')throw Error('Invalid browser WebM: '+size+' bytes, header '+header.toString('hex'));
 const inputProbe=JSON.parse((await exec(env.FFPROBE_PATH||'ffprobe',['-v','error','-show_streams','-of','json',recording],{timeout:20000})).stdout);
 if(!inputProbe.streams.some(s=>s.codec_type==='video'))throw Error('Browser recording contains no video track');
 const hasAudio=inputProbe.streams.some(s=>s.codec_type==='audio');
 await rename(recording,webm);
 onProgress({stage:'converting MP4',frames:total,total});
 await exec(env.FFMPEG_PATH||'ffmpeg',['-hide_banner','-loglevel','error','-y','-i',webm,'-c:v','libx264','-preset','ultrafast','-pix_fmt','yuv420p','-threads','2','-c:a','aac','-vf','tpad=stop_mode=clone:stop_duration=1','-r',String(fps),'-t',String(project.duration),converted],{signal,timeout:Math.max(120000,project.duration*10000)});
 onProgress({stage:'waiting for audio',frames:total,total});
 const voices=await voiceTask;signal?.throwIfAborted();
 const args=['-hide_banner','-loglevel','error','-y','-i',converted];
 for(const v of voices)args.push('-i',v.file);
 if(voices.length){const filters=voices.map((v,i)=>'['+(i+1)+':a]adelay='+Math.round(v.start*1000)+':all=1[a'+i+']');filters.push((hasAudio?'[0:a]':'')+voices.map((_,i)=>'[a'+i+']').join('')+'amix=inputs='+(voices.length+(hasAudio?1:0))+':normalize=0,apad,alimiter=limit=0.95[a]');args.push('-filter_complex',filters.join(';'),'-map','0:v','-map','[a]','-c:a','aac');}else args.push('-map','0:v','-map','0:a?','-c:a','copy');
 args.push('-c:v','copy','-t',String(project.duration),'-movflags','+faststart',tmp);
 encoder=spawn(env.FFMPEG_PATH||'ffmpeg',args,{stdio:['ignore','ignore','pipe'],windowsHide:true});
 let errors='';encoder.stderr.on('data',b=>{errors=(errors+b).slice(-4000)});
 done=new Promise((resolve,reject)=>{encoder.once('error',reject);encoder.once('close',code=>code===0?resolve():reject(Error('FFmpeg failed: '+errors)))});done.catch(()=>{});
 onProgress({stage:'merging',frames:total,total});await done;
 const {stdout}=await exec(env.FFPROBE_PATH||'ffprobe',['-v','error','-show_streams','-show_format','-of','json',tmp],{timeout:20000});const probe=JSON.parse(stdout),video=probe.streams.find(s=>s.codec_type==='video');if(video?.width!==width||video?.height!==height||Math.abs(Number(probe.format.duration)-project.duration)>0.15)throw Error('Output verification failed');
 await rename(tmp,output);onProgress({stage:'complete',frames:total,total});return {file:output,id,width,height,duration:Number(probe.format.duration)};
 }finally{voiceController.abort();await voiceTask.catch(()=>{});await rm(voiceDir,{recursive:true,force:true});signal?.removeEventListener('abort',abort);encoder?.kill();await browser?.close().catch(()=>{});await rm(tmp,{force:true});await rm(converted,{force:true});await rm(recording,{force:true});}
}
