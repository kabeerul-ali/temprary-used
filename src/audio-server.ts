import {readFile,realpath,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {z} from 'zod';
import {config} from './config';
import type {Project} from './schema';
const exec=promisify(execFile);
const manifest=z.array(z.object({id:z.string().regex(/^[a-zA-Z0-9_-]{1,80}$/),file:z.string().regex(/^(voices|bgm|sfx)\/[a-zA-Z0-9_-]+\.(wav|mp3|ogg|m4a)$/i),kind:z.enum(['voice','bgm','sfx']),license:z.string().min(1)}).strict()).max(200);
export async function loadAudio(){
 const root=await realpath(path.resolve(config.ASSETS_DIR,'audio'));
 const entries=manifest.parse(JSON.parse(await readFile(path.join(root,'manifest.json'),'utf8')));
 const seen=new Set<string>();const result=[];
 for(const a of entries){if(seen.has(a.id))throw new Error('Duplicate audio ID '+a.id);seen.add(a.id);const file=await realpath(path.join(root,a.file));if(!file.startsWith(root+path.sep))throw new Error('Unsafe audio path');
 const {stdout}=await exec(config.FFPROBE_PATH,['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',file],{timeout:10000});const duration=Number(stdout.trim());if(!Number.isFinite(duration)||duration<=0)throw new Error('Invalid audio duration '+a.id);result.push({...a,path:file,duration});}
 return result;
}
export type AudioAsset=Awaited<ReturnType<typeof loadAudio>>[number];
export function planAudio(p:Project,assets:AudioAsset[]){
 const tracks:{id:string;path:string;start:number;duration:number;gain:number;loop:boolean}[]=[];let offset=0;const fps=p.output.fps;
 for(const s of p.scenes){for(const d of s.dialogues){const a=assets.find(a=>a.id===d.audio);if(!a||a.kind!=='voice')throw new Error('Missing voice '+d.audio);if(d.startFrame+a.duration*fps>s.durationFrames+.001)throw new Error('Voice exceeds scene '+d.audio);tracks.push({id:a.id,path:a.path,start:(offset+d.startFrame)/fps,duration:a.duration,gain:1,loop:false});}
 for(const cue of s.audio){const a=assets.find(a=>a.id===cue.asset);if(!a)throw new Error('Missing audio '+cue.asset);const length=(cue.endFrame-cue.startFrame)/fps;tracks.push({id:a.id,path:a.path,start:(offset+cue.startFrame)/fps,duration:a.kind==='bgm'?length:Math.min(length,a.duration),gain:cue.gain,loop:a.kind==='bgm'});}offset+=s.durationFrames;}
 return tracks;
}
export async function mixAudio(p:Project,assets:AudioAsset[],output:string,signal?:AbortSignal){
 const tracks=planAudio(p,assets);const duration=p.scenes.reduce((n,s)=>n+s.durationFrames,0)/p.output.fps;const args=['-y','-f','lavfi','-i','anullsrc=r=48000:cl=stereo'];const filters=['[0:a]atrim=duration='+duration+'[base]'];
 tracks.forEach((t,i)=>{if(t.loop)args.push('-stream_loop','-1');args.push('-i',t.path);filters.push('['+(i+1)+':a]aresample=48000,aformat=channel_layouts=stereo,atrim=duration='+t.duration+',asetpts=PTS-STARTPTS,volume='+t.gain+',adelay='+Math.round(t.start*1000)+':all=1[t'+i+']');});
 filters.push('[base]'+tracks.map((_,i)=>'[t'+i+']').join('')+'amix=inputs='+(tracks.length+1)+':duration=first:normalize=0,alimiter=limit=0.95:latency=1[out]');
 await mkdir(path.dirname(output),{recursive:true});await exec(config.FFMPEG_PATH,[...args,'-filter_complex',filters.join(';'),'-map','[out]','-t',String(duration),'-c:a','pcm_s16le',output],{timeout:120000,signal,maxBuffer:4*1024*1024});
}
