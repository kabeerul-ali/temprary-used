import {existsSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
import path from 'node:path';
import {renderProject} from '../../packages/render/render.mjs';
import {Project} from '../../packages/schema/project.mjs';
export function installJobs(app,db,dir){
db.exec("CREATE TABLE IF NOT EXISTS jobs(id TEXT PRIMARY KEY, projectId TEXT NOT NULL, status TEXT NOT NULL, stage TEXT NOT NULL, frames INTEGER DEFAULT 0, total INTEGER DEFAULT 0, attempts INTEGER DEFAULT 0, error TEXT, artifact TEXT, created TEXT NOT NULL); CREATE UNIQUE INDEX IF NOT EXISTS active_project_job ON jobs(projectId) WHERE status IN ('queued','running')");
db.prepare("UPDATE jobs SET status='queued',stage='recovered',frames=0 WHERE status='running'").run();
let active=null;const live=new Map();
const get=id=>db.prepare('SELECT * FROM jobs WHERE id=?').get(id);
async function pump(){if(active)return;const j=db.prepare("SELECT * FROM jobs WHERE status='queued' ORDER BY created LIMIT 1").get();if(!j)return;const controller=new AbortController();active={id:j.id,controller};live.set(j.id,{started:Date.now()});db.prepare("UPDATE jobs SET status='running',stage='preparing',attempts=attempts+1,error=NULL WHERE id=?").run(j.id);
try{const row=db.prepare('SELECT payload FROM projects WHERE id=?').get(j.projectId);const project=Project.parse(JSON.parse(row.payload));const result=await renderProject(project,{dir:path.join(dir,'videos'),signal:controller.signal,onProgress:p=>{db.prepare('UPDATE jobs SET stage=?,frames=?,total=? WHERE id=?').run(p.stage,p.frames,p.total,j.id);const l=live.get(j.id);if(l){if(p.thumbnail)l.thumbnail=p.thumbnail;if(p.stage==='recording'&&!l.renderStarted)l.renderStarted=Date.now();}}});db.prepare("UPDATE jobs SET status='complete',stage='complete',artifact=? WHERE id=?").run(path.basename(result.file),j.id);}
catch(e){db.prepare("UPDATE jobs SET status=?,stage=?,error=? WHERE id=?").run(controller.signal.aborted?'cancelled':'failed',controller.signal.aborted?'cancelled':'failed',String(e.message).slice(0,500),j.id);}
finally{live.delete(j.id);active=null;setImmediate(pump);}}
const snapshot=()=>db.prepare('SELECT * FROM jobs ORDER BY created DESC').all().map(j=>{const l=live.get(j.id),elapsed=l?(Date.now()-l.started)/1000:null,eta=l?.renderStarted&&j.frames>15&&j.total>j.frames?(Date.now()-l.renderStarted)/1000*(j.total-j.frames)/j.frames:null;return {...j,elapsed,eta,hasThumbnail:!!l?.thumbnail};});
app.get('/api/jobs',(_,res)=>res.json(snapshot()));
app.get('/api/jobs/events',(req,res)=>{res.set({'Content-Type':'text/event-stream','Cache-Control':'no-cache','Connection':'keep-alive'});res.flushHeaders();let seq=0;const send=()=>{if(!res.writableEnded&&!res.writableNeedDrain)res.write('id: '+(++seq)+'\ndata: '+JSON.stringify(snapshot())+'\n\n')};send();const timer=setInterval(send,1000);res.on('close',()=>clearInterval(timer));});
app.get('/api/jobs/:id/thumbnail',(req,res)=>{const image=live.get(req.params.id)?.thumbnail;if(!image)return res.sendStatus(404);res.set('Cache-Control','no-store').type('jpeg').send(image);});

app.post('/api/jobs',(req,res)=>{const projectId=req.body?.projectId;if(typeof projectId!=='string'||!db.prepare('SELECT id FROM projects WHERE id=?').get(projectId))return res.status(404).json({error:'Project not found'});if(db.prepare("SELECT id FROM jobs WHERE projectId=? AND status IN ('queued','running')").get(projectId))return res.status(409).json({error:'Project already queued'});const id=randomUUID();db.prepare("INSERT INTO jobs(id,projectId,status,stage,created) VALUES (?,?,'queued','queued',?)").run(id,projectId,new Date().toISOString());res.status(201).json({id});setImmediate(pump);});
app.post('/api/jobs/:id/cancel',(req,res)=>{const j=get(req.params.id);if(!j||!['queued','running'].includes(j.status))return res.status(409).json({error:'Job not active'});if(active?.id===j.id)active.controller.abort();else db.prepare("UPDATE jobs SET status='cancelled',stage='cancelled' WHERE id=?").run(j.id);res.json({ok:true});});
app.post('/api/jobs/:id/retry',(req,res)=>{const j=get(req.params.id);if(!j||!['failed','cancelled'].includes(j.status))return res.status(409).json({error:'Job cannot retry'});if(db.prepare("SELECT id FROM jobs WHERE projectId=? AND status IN ('queued','running')").get(j.projectId))return res.status(409).json({error:'Project already queued'});db.prepare("UPDATE jobs SET status='queued',stage='queued',frames=0,total=0,error=NULL WHERE id=?").run(j.id);res.json({ok:true});setImmediate(pump);});
app.get('/api/jobs/:id/webm',(req,res)=>{const j=get(req.params.id);if(j?.status!=='complete'||!/^[-a-f0-9]+\.mp4$/.test(j.artifact||''))return res.sendStatus(404);res.download(path.join(dir,'videos',j.artifact.replace(/\.mp4$/,'.webm')));});
app.get('/api/jobs/:id/video',(req,res)=>{const j=get(req.params.id);if(j?.status!=='complete'||!/^[-a-f0-9]+\.mp4$/.test(j.artifact||''))return res.sendStatus(404);res.sendFile(path.join(dir,'videos',j.artifact));});
setImmediate(pump);
}
