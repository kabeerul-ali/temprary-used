import {useEffect,useRef} from 'react';
import type {Project} from './schema';
export type AudioMeta={id:string;duration:number;kind:'voice'|'bgm'|'sfx'};
export function AudioPreview({scene,fps,frame,playing,assets}:{scene:Project['scenes'][number];fps:number;frame:number;playing:boolean;assets:AudioMeta[]}){
 const players=useRef(new Map<string,HTMLAudioElement>());
 useEffect(()=>()=>{for(const p of players.current.values()){p.pause();p.removeAttribute('src');p.load()}players.current.clear()},[scene,assets]);
 const cues=[...scene.dialogues.map((d,i)=>({key:'d'+i,id:d.audio,start:d.startFrame,end:d.startFrame+(assets.find(a=>a.id===d.audio)?.duration??0)*fps,gain:1,caption:d.caption})),...scene.audio.map((a,i)=>({key:'a'+i,id:a.asset,start:a.startFrame,end:a.endFrame,gain:a.gain,caption:''}))];
 useEffect(()=>{for(const c of cues){const a=assets.find(a=>a.id===c.id);if(!a)continue;let p=players.current.get(c.key);if(!p){p=new Audio('/api/audio/'+encodeURIComponent(c.id));p.preload='auto';players.current.set(c.key,p)}const elapsed=(frame-c.start)/fps;const active=playing&&frame>=c.start&&frame<c.end&&(a.kind==='bgm'||elapsed<a.duration);if(!active){p.pause();continue}p.loop=a.kind==='bgm';p.volume=Math.min(1,c.gain);const target=p.loop?elapsed%a.duration:elapsed;if(p.readyState>=1&&Math.abs(p.currentTime-target)>.2)p.currentTime=target;if(p.paused)void p.play().catch(()=>{});}},[frame,playing,scene,assets,fps]);
 return <div aria-live="off" style={{textAlign:'center',minHeight:48,fontSize:22,padding:8}}>{cues.filter(c=>c.caption&&frame>=c.start&&frame<c.end).map(c=><div key={c.key}>{c.caption}</div>)}</div>
}
