import {chromium} from 'playwright';
import {spawn,execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdir,rename,rm,writeFile} from 'node:fs/promises';
import {once} from 'node:events';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {previewDocument} from '../canvas-runtime/preview.mjs';
import {prepareVoices} from '../voice/fish.mjs';
const exec=promisify(execFile);
export async function renderProject(project,{dir,signal,onProgress=()=>{},env=process.env}){
 const [width,height]=project.video==='short'?[1080,1920]:[1920,1080],fps=Number(env.RENDER_FPS||24),total=Math.ceil(project.duration*fps);
 if(![15,24,30].includes(fps))throw Error('RENDER_FPS must be 15, 24 or 30');
 await mkdir(dir,{recursive:true});const id=randomUUID(),tmp=path.join(dir,id+'.tmp.mp4'),output=path.join(dir,id+'.mp4');
 const voices=await prepareVoices(project,{cacheDir:path.join(dir,'voice-cache'),env});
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
 const procedural=await page.evaluate(async duration=>{if(typeof window.scheduleAudio!=='function')return null;const rate=44100,ctx=new OfflineAudioContext(1,Math.ceil(duration*rate),rate);await window.scheduleAudio(ctx,duration);const samples=(await ctx.startRendering()).getChannelData(0),buffer=new ArrayBuffer(44+samples.length*2),v=new DataView(buffer);const str=(offset,s)=>{for(let i=0;i<s.length;i++)v.setUint8(offset+i,s.charCodeAt(i))};str(0,'RIFF');v.setUint32(4,buffer.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,samples.length*2,true);for(let i=0;i<samples.length;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,samples[i]))*32767,true);const bytes=new Uint8Array(buffer);let chunks=[];for(let i=0;i<bytes.length;i+=16384)chunks.push(String.fromCharCode(...bytes.subarray(i,i+16384)));return btoa(chunks.join(''));},project.duration);
 if(procedural){await writeFile(audioFile,Buffer.from(procedural,'base64'));voices.push({file:audioFile,start:0});}
 const args=['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0'];
 for(const v of voices)args.push('-i',v.file);
 if(voices.length){const filters=voices.map((v,i)=>'['+(i+1)+':a]adelay='+Math.round(v.start*1000)+':all=1[a'+i+']');filters.push(voices.map((_,i)=>'[a'+i+']').join('')+'amix=inputs='+voices.length+':normalize=0,apad,alimiter=limit=0.95[a]');args.push('-filter_complex',filters.join(';'),'-map','0:v','-map','[a]','-c:a','aac');}else args.push('-map','0:v');
 args.push('-c:v','libx264','-preset','ultrafast','-pix_fmt','yuv420p','-threads','2','-t',String(project.duration),'-movflags','+faststart',tmp);
 encoder=spawn(env.FFMPEG_PATH||'ffmpeg',args,{stdio:['pipe','ignore','pipe'],windowsHide:true});
 let errors='';encoder.stderr.on('data',b=>{errors=(errors+b).slice(-4000)});encoder.stdin.on('error',()=>{});
 done=new Promise((resolve,reject)=>{encoder.once('error',reject);encoder.once('close',code=>code===0?resolve():reject(Error('FFmpeg failed: '+errors)))});done.catch(()=>{});
 for(let i=0;i<total;i++){signal?.throwIfAborted();if(encoder.exitCode!==null)await done;await page.evaluate(async t=>{await window.renderFrame(t)},i/fps);const encoded=await page.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',0.85).split(',')[1]);const frame=Buffer.from(encoded,'base64');if(!encoder.stdin.write(frame))await Promise.race([once(encoder.stdin,'drain'),done.then(()=>{throw Error('Encoder closed early')})]);if(i%15===0)onProgress({stage:'rendering',frames:i+1,total,...(i%60===0?{thumbnail:frame}:{})});}
 encoder.stdin.end();await done;
 const {stdout}=await exec(env.FFPROBE_PATH||'ffprobe',['-v','error','-show_streams','-show_format','-of','json',tmp],{timeout:20000});const probe=JSON.parse(stdout),video=probe.streams.find(s=>s.codec_type==='video');if(video?.width!==width||video?.height!==height||Math.abs(Number(probe.format.duration)-project.duration)>0.15)throw Error('Output verification failed');
 await rename(tmp,output);onProgress({stage:'complete',frames:total,total});return {file:output,id,width,height,duration:Number(probe.format.duration)};
 }finally{signal?.removeEventListener('abort',abort);encoder?.kill();await browser?.close().catch(()=>{});await rm(tmp,{force:true});await rm(audioFile,{force:true});}
}
