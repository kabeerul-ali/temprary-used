import {chromium} from 'playwright';
import {spawn,execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdir,rename,rm,writeFile,appendFile} from 'node:fs/promises';
import {once} from 'node:events';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {previewDocument} from '../canvas-runtime/preview.mjs';
import {prepareVoices} from '../voice/fish.mjs';
const exec=promisify(execFile);
export async function renderProject(project,{dir,signal,onProgress=()=>{},env=process.env}){
 const [width,height]=project.video==='short'?[1080,1920]:[1920,1080],fps=Number(env.RENDER_FPS||30),total=Math.ceil(project.duration*fps);
 if(![15,24,30].includes(fps))throw Error('RENDER_FPS must be 15, 24 or 30');
 await mkdir(dir,{recursive:true});const id=randomUUID(),tmp=path.join(dir,id+'.tmp.mp4'),output=path.join(dir,id+'.mp4');
 const voiceTask=prepareVoices(project,{cacheDir:path.join(dir,'voice-cache'),env,signal});voiceTask.catch(()=>{});
 const webm=path.join(dir,id+'.webm'),recording=webm+'.tmp';
 let browser,encoder,done;const audioFile=path.join(dir,id+'.wav');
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
 const audioPage=await context.newPage();await audioPage.setContent(previewDocument(project,'audio'),{waitUntil:'load',timeout:10000});
 const audioTask=audioPage.evaluate(async duration=>{if(typeof window.scheduleAudio!=='function')return null;const rate=44100,ctx=new OfflineAudioContext(1,Math.ceil(duration*rate),rate);await window.scheduleAudio(ctx,duration);const samples=(await ctx.startRendering()).getChannelData(0),buffer=new ArrayBuffer(44+samples.length*2),v=new DataView(buffer);const str=(offset,s)=>{for(let i=0;i<s.length;i++)v.setUint8(offset+i,s.charCodeAt(i))};str(0,'RIFF');v.setUint32(4,buffer.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,samples.length*2,true);for(let i=0;i<samples.length;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,samples[i]))*32767,true);const bytes=new Uint8Array(buffer);let chunks=[];for(let i=0;i<bytes.length;i+=16384)chunks.push(String.fromCharCode(...bytes.subarray(i,i+16384)));return btoa(chunks.join(''));},project.duration);
 audioTask.catch(()=>{});
 await writeFile(recording,Buffer.alloc(0));
 await page.exposeFunction('writeRecordingChunk',async b64=>{signal?.throwIfAborted();await appendFile(recording,Buffer.from(b64,'base64'));});
 await page.exposeFunction('recordProgress',seconds=>onProgress({stage:'recording',frames:Math.min(total,Math.floor(seconds*fps)),total}));
 await page.evaluate(async ({duration,fps})=>{
 const canvas=document.querySelector('canvas');await window.renderFrame(0);
 const stream=canvas.captureStream(fps),mimeType=['video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));if(!mimeType)throw Error('WebM recording unavailable');
 const recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:5000000});
 let writes=Promise.resolve(),raf,timer;
 try{await new Promise((resolve,reject)=>{recorder.onerror=e=>reject(e.error||Error('Recorder failed'));recorder.ondataavailable=e=>{if(e.data.size)writes=writes.then(async()=>{const a=new Uint8Array(await e.data.arrayBuffer());let parts=[];for(let i=0;i<a.length;i+=16384)parts.push(String.fromCharCode(...a.subarray(i,i+16384)));await window.writeRecordingChunk(btoa(parts.join('')))});writes.catch(reject)};recorder.onstop=()=>writes.then(resolve,reject);recorder.start(1000);const start=performance.now();let last=-1;const tick=async()=>{try{const t=Math.min(duration,(performance.now()-start)/1000);await window.renderFrame(t);if(Math.floor(t)!==last){last=Math.floor(t);await window.recordProgress(t)}if(t<duration)raf=requestAnimationFrame(tick);else if(recorder.state==='recording')recorder.stop()}catch(e){reject(e)}};raf=requestAnimationFrame(tick);timer=setTimeout(()=>reject(Error('Recording timed out')),duration*1000+15000);});}finally{clearTimeout(timer);cancelAnimationFrame(raf);if(recorder.state==='recording')recorder.stop();stream.getTracks().forEach(t=>t.stop());}
 },{duration:project.duration,fps});
 await rename(recording,webm);
 onProgress({stage:'waiting for audio',frames:total,total});
 const [voices,procedural]=await Promise.all([voiceTask,audioTask]);signal?.throwIfAborted();
 if(procedural){await writeFile(audioFile,Buffer.from(procedural,'base64'));voices.push({file:audioFile,start:0});}
 const args=['-hide_banner','-loglevel','error','-y','-i',webm];
 for(const v of voices)args.push('-i',v.file);
 if(voices.length){const filters=voices.map((v,i)=>'['+(i+1)+':a]adelay='+Math.round(v.start*1000)+':all=1[a'+i+']');filters.push(voices.map((_,i)=>'[a'+i+']').join('')+'amix=inputs='+voices.length+':normalize=0,apad,alimiter=limit=0.95[a]');args.push('-filter_complex',filters.join(';'),'-map','0:v','-map','[a]','-c:a','aac');}else args.push('-map','0:v');
 args.push('-c:v','libx264','-preset','ultrafast','-pix_fmt','yuv420p','-threads','2','-vf','tpad=stop_mode=clone:stop_duration=1','-r',String(fps),'-t',String(project.duration),'-movflags','+faststart',tmp);
 encoder=spawn(env.FFMPEG_PATH||'ffmpeg',args,{stdio:['ignore','ignore','pipe'],windowsHide:true});
 let errors='';encoder.stderr.on('data',b=>{errors=(errors+b).slice(-4000)});
 done=new Promise((resolve,reject)=>{encoder.once('error',reject);encoder.once('close',code=>code===0?resolve():reject(Error('FFmpeg failed: '+errors)))});done.catch(()=>{});
 onProgress({stage:'merging',frames:total,total});await done;
 const {stdout}=await exec(env.FFPROBE_PATH||'ffprobe',['-v','error','-show_streams','-show_format','-of','json',tmp],{timeout:20000});const probe=JSON.parse(stdout),video=probe.streams.find(s=>s.codec_type==='video');if(video?.width!==width||video?.height!==height||Math.abs(Number(probe.format.duration)-project.duration)>0.15)throw Error('Output verification failed');
 await rename(tmp,output);onProgress({stage:'complete',frames:total,total});return {file:output,id,width,height,duration:Number(probe.format.duration)};
 }finally{signal?.removeEventListener('abort',abort);encoder?.kill();await browser?.close().catch(()=>{});await rm(tmp,{force:true});await rm(audioFile,{force:true});await rm(recording,{force:true});}
}
