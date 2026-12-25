import {chromium} from 'playwright';
import {spawn,execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdir,mkdtemp,rm,rename} from 'node:fs/promises';
import path from 'node:path';
import {config} from './config';
import {mixAudio,type AudioAsset} from './audio-server';
import type {Project} from './schema';
const exec=promisify(execFile);
export async function renderVideo(p:Project,assets:AudioAsset[],output:string,progress:(stage:string,pct:number)=>void){
 await mkdir(path.resolve(config.TEMP_DIR),{recursive:true});await mkdir(path.dirname(output),{recursive:true});
 const dir=await mkdtemp(path.resolve(config.TEMP_DIR,'render-'));const silent=path.join(dir,'silent.mp4'),wav=path.join(dir,'audio.wav');const partial=output+'.partial.mp4';
 let browser:Awaited<ReturnType<typeof chromium.launch>>|undefined;let encoder:ReturnType<typeof spawn>|undefined;
 try{
 const {width,height,fps}=p.output;const total=p.scenes.reduce((n,s)=>n+s.durationFrames,0);
 browser=await chromium.launch({headless:true,executablePath:config.CHROMIUM_PATH||undefined,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
 const base='http://'+config.HOST+':'+config.PORT;await page.route('**/*',route=>route.request().url().startsWith(base+'/')?route.continue():route.abort());
 await page.goto(base+'/?capture=1');await page.waitForFunction(()=>Boolean((window as any).videoCapture));
 await page.evaluate(({p,a})=>(window as any).videoCapture.init(p,a),{p,a:assets.map(({id,duration})=>({id,duration}))});
 await page.evaluate(()=>document.fonts.ready.then(()=>true));
 const proc=spawn(config.FFMPEG_PATH,['-y','-f','image2pipe','-vcodec','png','-framerate',String(fps),'-i','pipe:0','-an','-c:v','libx264','-preset','ultrafast','-crf','22','-pix_fmt','yuv420p','-threads','2',silent],{stdio:['pipe','ignore','pipe']});encoder=proc;let log='';proc.stderr.on('data',d=>{log=(log+d).slice(-8000)});
 const done=new Promise<void>((resolve,reject)=>{proc.once('error',reject);proc.once('close',code=>code===0?resolve():reject(new Error('Encoder failed: '+log)))});void done.catch(()=>{});
 proc.stdin.on('error',()=>{});
 let n=0;for(let i=0;i<p.scenes.length;i++){for(let f=0;f<p.scenes[i].durationFrames;f++){await page.evaluate(({i,f})=>(window as any).videoCapture.frame(i,f),{i,f});const png=await page.screenshot({type:'png',animations:'disabled',timeout:30000});await new Promise<void>((resolve,reject)=>proc.stdin.write(png,e=>e?reject(e):resolve()));n++;progress('Rendering frame '+n+' / '+total,Math.floor(n/total*85));}}
 proc.stdin.end();await done;await browser.close();browser=undefined;
 progress('Mixing audio',88);await mixAudio(p,assets,wav);
 progress('Muxing MP4',95);await exec(config.FFMPEG_PATH,['-y','-i',silent,'-i',wav,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',String(total/fps),partial],{timeout:120000});
 progress('Verifying output',98);const {stdout}=await exec(config.FFPROBE_PATH,['-v','error','-show_streams','-show_format','-of','json',partial],{timeout:30000});const meta=JSON.parse(stdout);const v=meta.streams.find((s:any)=>s.codec_type==='video');const a=meta.streams.find((s:any)=>s.codec_type==='audio');if(!v||!a||v.width!==width||v.height!==height||Number(v.nb_frames)!==total||Math.abs(Number(meta.format.duration)-total/fps)>1/fps+.03)throw new Error('Output verification failed');await rename(partial,output);
 }finally{if(encoder&&encoder.exitCode===null)encoder.kill();await browser?.close().catch(()=>{});await rm(dir,{recursive:true,force:true});await rm(partial,{force:true});}
}
