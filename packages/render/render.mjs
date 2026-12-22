import {chromium} from 'playwright';
import {spawn,execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdir,rename,rm} from 'node:fs/promises';
import {once} from 'node:events';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {previewDocument} from '../canvas-runtime/preview.mjs';
import {prepareVoices} from '../voice/fish.mjs';
const exec=promisify(execFile);
export async function renderProject(project,{dir,signal,onProgress=()=>{},env=process.env}){
 const [width,height]=project.video==='short'?[1080,1920]:[1920,1080],fps=30,total=Math.ceil(project.duration*fps);
 await mkdir(dir,{recursive:true});const id=randomUUID(),tmp=path.join(dir,id+'.tmp.mp4'),output=path.join(dir,id+'.mp4');
 const voices=await prepareVoices(project,{cacheDir:path.join(dir,'voice-cache'),env});
 let browser,encoder,done;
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
 const args=['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','png','-i','pipe:0'];
 for(const v of voices)args.push('-i',v.file);
 if(voices.length){const filters=voices.map((v,i)=>'['+(i+1)+':a]adelay='+Math.round(v.start*1000)+':all=1[a'+i+']');filters.push(voices.map((_,i)=>'[a'+i+']').join('')+'amix=inputs='+voices.length+':normalize=0,apad,alimiter=limit=0.95[a]');args.push('-filter_complex',filters.join(';'),'-map','0:v','-map','[a]','-c:a','aac');}else args.push('-map','0:v');
 args.push('-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p','-threads','2','-t',String(project.duration),'-movflags','+faststart',tmp);
 encoder=spawn(env.FFMPEG_PATH||'ffmpeg',args,{stdio:['pipe','ignore','pipe'],windowsHide:true});
 let errors='';encoder.stderr.on('data',b=>{errors=(errors+b).slice(-4000)});encoder.stdin.on('error',()=>{});
 done=new Promise((resolve,reject)=>{encoder.once('error',reject);encoder.once('close',code=>code===0?resolve():reject(Error('FFmpeg failed: '+errors)))});done.catch(()=>{});
 for(let i=0;i<total;i++){signal?.throwIfAborted();if(encoder.exitCode!==null)await done;await page.evaluate(async t=>{await window.renderFrame(t)},i/fps);const frame=await page.locator('canvas').screenshot({type:'png',timeout:10000,animations:'disabled'});if(!encoder.stdin.write(frame))await Promise.race([once(encoder.stdin,'drain'),done.then(()=>{throw Error('Encoder closed early')})]);if(i%15===0)onProgress({stage:'rendering',frames:i+1,total,...(i%60===0?{thumbnail:frame}:{})});}
 encoder.stdin.end();await done;
 const {stdout}=await exec(env.FFPROBE_PATH||'ffprobe',['-v','error','-show_streams','-show_format','-of','json',tmp],{timeout:20000});const probe=JSON.parse(stdout),video=probe.streams.find(s=>s.codec_type==='video');if(video?.width!==width||video?.height!==height||Math.abs(Number(probe.format.duration)-project.duration)>0.15)throw Error('Output verification failed');
 await rename(tmp,output);onProgress({stage:'complete',frames:total,total});return {file:output,id,width,height,duration:Number(probe.format.duration)};
 }finally{signal?.removeEventListener('abort',abort);encoder?.kill();await browser?.close().catch(()=>{});await rm(tmp,{force:true});}
}
