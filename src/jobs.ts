import { renderVideo } from './video-server';
import {mkdirSync,readFileSync,writeFileSync,renameSync,existsSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
import path from 'node:path';
import {config} from './config';
import {compileTimeline,type Project} from './schema';
import {preflight} from './assets';
import {loadAudio,planAudio} from './audio-server';
type Status='queued'|'running'|'completed'|'failed'|'cancelled';
type Job={id:string;title:string;status:Status;stage:string;progress:number;createdAt:string;startedAt?:string;endedAt?:string;error?:string;kind:'video';mode:'fast'|'quality';project:Project};
const store=new Map<string,Job>();let active=0;const controllers=new Map<string,AbortController>();
const history=path.resolve(config.OUTPUT_DIR,'jobs.json');
function persist(){mkdirSync(path.dirname(history),{recursive:true});writeFileSync(history+'.tmp',JSON.stringify([...store.values()]));renameSync(history+'.tmp',history)}
export function restoreJobs(){if(!existsSync(history))return;const rows=JSON.parse(readFileSync(history,'utf8')) as Job[];for(const j of rows){if(!/^[0-9a-f-]{36}$/.test(j.id))continue;j.mode=j.mode==='fast'?'fast':'quality';j.project=compileTimeline(j.project).project;if(j.status==='running'||j.status==='queued'){j.status='failed';j.stage='Interrupted';j.error='Server restarted; retry to render again';j.endedAt=new Date().toISOString()}if(j.status==='completed'&&!existsSync(file(j.id))){j.status='failed';j.error='Output missing'}store.set(j.id,j)}persist()}
function publicJob(j:Job){const {project,...rest}=j;return rest}
export function jobs(){return [...store.values()].reverse().map(publicJob)}
function get(id:string){const j=store.get(id);if(!j)throw new Error('Job not found');return j}
const file=(id:string)=>path.resolve(config.OUTPUT_DIR,id+'.mp4');
export async function enqueue(input:unknown,mode:unknown='quality'){if(mode!=='fast'&&mode!=='quality')throw Error('Invalid render mode');const p=compileTimeline(input).project;const a=await loadAudio();const errors=preflight(p,a.map(x=>x.id));if(errors.length)throw new Error(errors.join('; '));planAudio(p,a);if(store.size>=100)throw new Error('Job limit reached; archive old jobs manually while server is stopped');const j:Job={id:randomUUID(),title:p.title,status:'queued',stage:'Waiting',progress:0,createdAt:new Date().toISOString(),kind:'video',mode,project:p};store.set(j.id,j);persist();setImmediate(pump);return publicJob(j)}
function pump(){while(active<config.MAX_CONCURRENT_JOBS){const j=[...store.values()].find(x=>x.status==='queued');if(!j)return;active++;j.status='running';j.stage='Starting renderer';j.startedAt=new Date().toISOString();persist();void run(j)}}
async function run(j:Job){const controller=new AbortController();controllers.set(j.id,controller);try{await renderVideo(j.project,await loadAudio(),file(j.id),(stage,progress)=>{j.stage=stage;j.progress=progress},controller.signal,j.mode);j.status='completed';j.stage='MP4 ready';j.progress=100}catch(e){j.status=controller.signal.aborted?'cancelled':'failed';j.stage=controller.signal.aborted?'Cancelled':'Failed';j.error=String(e)}finally{j.endedAt=new Date().toISOString();controllers.delete(j.id);active--;persist();pump()}}
export function cancel(id:string){const j=get(id);if(j.status==='running'){controllers.get(id)?.abort();j.stage='Cancelling';persist();return publicJob(j)}if(j.status!=='queued')throw new Error('Only queued or running jobs can be cancelled');j.status='cancelled';j.stage='Cancelled';j.endedAt=new Date().toISOString();persist();return publicJob(j)}
export async function retry(id:string){const j=get(id);if(j.status!=='failed'&&j.status!=='cancelled')throw new Error('Only failed or cancelled jobs can be retried');return enqueue(j.project,j.mode)}
export function outputPath(id:string){const j=get(id);if(j.status!=='completed')throw new Error('Output not ready');return file(j.id)}
