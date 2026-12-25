import 'dotenv/config';
import {execFileSync} from 'node:child_process';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
const base='http://'+(process.env.HOST||'127.0.0.1')+':'+(process.env.PORT||4310);
const dir=await mkdtemp(path.join(tmpdir(),'3d-smoke-'));
async function request(url,body){const r=await fetch(base+url,body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok)throw Error(await r.text());return r}
try{
for(const [width,height] of [[1280,720],[720,1280]]){
const p={schemaVersion:1,title:'Smoke '+width+'x'+height,output:{width,height,fps:24},seed:42,scenes:[{id:'s',durationFrames:24,environment:'village_night',characters:[{id:'hero',asset:'traveler_glb',position:[0,0,0]}],camera:[{frame:0,position:[4,2.5,7],target:[0,1,0]}],actions:[],dialogues:[],audio:[]}]};
const j=await (await request('/api/jobs',p)).json();let complete=false;
for(let i=0;i<300;i++){await new Promise(r=>setTimeout(r,1000));const job=(await (await request('/api/jobs')).json()).find(x=>x.id===j.id);if(!job)throw Error('Job disappeared');if(job.status==='failed'||job.status==='cancelled')throw Error(job.error||job.status);if(job.status==='completed'){complete=true;break}}
if(!complete)throw Error('Smoke timeout; inspect job '+j.id);
const file=path.join(dir,width+'.mp4');await writeFile(file,Buffer.from(await (await request('/api/jobs/'+j.id+'/download')).arrayBuffer()));
const meta=JSON.parse(execFileSync(process.env.FFPROBE_PATH||'ffprobe',['-v','error','-show_streams','-of','json',file],{encoding:'utf8'}));const v=meta.streams.find(s=>s.codec_type==='video');if(!v||v.width!==width||v.height!==height||Number(v.nb_frames)!==24||!meta.streams.some(s=>s.codec_type==='audio'))throw Error('Invalid output '+width);
console.log('PASS '+width+'x'+height+' job '+j.id);
}
}finally{await rm(dir,{recursive:true,force:true})}
