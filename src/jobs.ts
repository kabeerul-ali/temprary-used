import { renderVideo } from './video-server';
import {randomUUID} from 'node:crypto';
import path from 'node:path';
import {config} from './config';
import {compileTimeline,type Project} from './schema';
import {preflight} from './assets';
import {loadAudio,planAudio} from './audio-server';
type Status='queued'|'running'|'completed'|'failed'|'cancelled';
type Job={id:string;title:string;status:Status;stage:string;progress:number;createdAt:string;startedAt?:string;endedAt?:string;error?:string;kind:'video';project:Project};
const store=new Map<string,Job>();let active=0;
function publicJob(j:Job){const {project,...rest}=j;return rest}
export function jobs(){return [...store.values()].reverse().map(publicJob)}
function get(id:string){const j=store.get(id);if(!j)throw new Error('Job not found');return j}
const file=(id:string)=>path.resolve(config.OUTPUT_DIR,id+'.mp4');
export async function enqueue(input:unknown){const p=compileTimeline(input).project;const a=await loadAudio();const errors=preflight(p,a.map(x=>x.id));if(errors.length)throw new Error(errors.join('; '));planAudio(p,a);if(store.size>=100)throw new Error('Job limit reached; restart server to clear history');const j:Job={id:randomUUID(),title:p.title,status:'queued',stage:'Waiting',progress:0,createdAt:new Date().toISOString(),kind:'video',project:p};store.set(j.id,j);setImmediate(pump);return publicJob(j)}
function pump(){while(active<config.MAX_CONCURRENT_JOBS){const j=[...store.values()].find(x=>x.status==='queued');if(!j)return;active++;j.status='running';j.stage='Starting renderer';j.startedAt=new Date().toISOString();void run(j)}}
async function run(j:Job){try{await renderVideo(j.project,await loadAudio(),file(j.id),(stage,progress)=>{j.stage=stage;j.progress=progress});j.status='completed';j.stage='MP4 ready';j.progress=100}catch(e){j.status='failed';j.stage='Failed';j.error=String(e)}finally{j.endedAt=new Date().toISOString();active--;pump()}}
export function cancel(id:string){const j=get(id);if(j.status!=='queued')throw new Error('Only queued jobs can be cancelled in this version');j.status='cancelled';j.stage='Cancelled';j.endedAt=new Date().toISOString();return publicJob(j)}
export async function retry(id:string){const j=get(id);if(j.status!=='failed'&&j.status!=='cancelled')throw new Error('Only failed or cancelled jobs can be retried');return enqueue(j.project)}
export function outputPath(id:string){const j=get(id);if(j.status!=='completed')throw new Error('Output not ready');return file(j.id)}
