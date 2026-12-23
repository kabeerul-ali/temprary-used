import {installUploads} from './uploads.mjs';
import {installJobs} from './jobs.mjs';
import {installVoice} from './voice.mjs';
import {MongoClient} from 'mongodb';
import 'dotenv/config';
import express from 'express';

import {rm} from 'node:fs/promises';
import {mkdirSync} from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {Project} from '../../packages/schema/project.mjs';
const port=Number(process.env.PORT||4310), dir=path.resolve(process.env.DATA_DIR||'data');
mkdirSync(dir,{recursive:true});

if(!process.env.MONGODB_URI)throw Error('MONGODB_URI is required');
const mongo=new MongoClient(process.env.MONGODB_URI);await mongo.connect();
const db=mongo.db(process.env.MONGODB_DB||'animated_canva');const stories=db.collection('stories'),jobs=db.collection('render_jobs_v2'),uploads=db.collection('uploads_v2');
await stories.createIndex({id:1},{unique:true});
const app=express();
app.use((req,res,next)=>{if(!['127.0.0.1:'+port,'localhost:'+port,'127.0.0.1:5173','localhost:5173'].includes(req.headers.host))return res.sendStatus(403);if(req.headers.origin&&!['http://127.0.0.1:'+port,'http://localhost:'+port,'http://127.0.0.1:5173','http://localhost:5173'].includes(req.headers.origin))return res.sendStatus(403);next();});
app.use(express.json({limit:'3mb'}));
app.get('/api/health',(_,res)=>res.json({ok:true,storage:'MongoDB Atlas',fishConfigured:!!process.env.FISH_AUDIO_API_KEY,renderAvailable:true}));
app.post('/api/import/validate',(req,res)=>{const p=Project.safeParse(req.body);res.status(p.success?200:400).json(p.success?{ok:true,project:p.data,validation:'schema only'}:{ok:false,issues:p.error.issues});});
app.post('/api/projects',async(req,res)=>{const p=Project.safeParse(req.body);if(!p.success)return res.status(400).json({issues:p.error.issues});const id=randomUUID();const createdAt=new Date().toISOString();await stories.insertOne({id,project:p.data,created:false,yt_publish:false,insta_publish:false,createdAt,error:null});res.status(201).json({id});});
app.get('/api/projects',async(_,res)=>res.json(await stories.find({},{projection:{_id:0}}).sort({createdAt:-1}).toArray()));
app.delete('/api/projects/:id',async(req,res)=>{const id=req.params.id;if(await jobs.findOne({projectId:id,status:{$in:['queued','running']}}))return res.status(409).json({error:'Active job'});const rows=await jobs.find({projectId:id}).toArray();const ids=rows.map(j=>j.id);if(await uploads.findOne({jobId:{$in:ids},status:{$in:['queued','uploading']}}))return res.status(409).json({error:'Active upload'});for(const j of rows){if(/^[-a-f0-9]+\.mp4$/.test(j.artifact||'')){await rm(path.join(dir,'videos',j.artifact),{force:true});await rm(path.join(dir,'videos',j.artifact.replace(/\.mp4$/,'.webm')),{force:true});}}await uploads.deleteMany({jobId:{$in:ids}});await jobs.deleteMany({projectId:id});await stories.deleteOne({id});res.json({ok:true});});
app.put('/api/projects/:id',async(req,res)=>{const p=Project.safeParse(req.body);if(!p.success)return res.status(400).json({issues:p.error.issues});const id=req.params.id;if(await jobs.findOne({projectId:id}))return res.status(409).json({error:'Cannot edit story with job history'});const result=await stories.updateOne({id},{$set:{project:p.data}});if(!result.matchedCount)return res.sendStatus(404);res.json({ok:true});});

installVoice(app,dir);
await installJobs(app,jobs,dir,stories);
await installUploads(app,jobs,uploads,dir,stories);
app.use(express.static(path.resolve('dist')));
app.get(/^(?!\/api\/).*/,(_,res)=>res.sendFile(path.resolve('dist/index.html')));
app.use((err,req,res,next)=>{res.status(err.status||500).json({error:err.status===400?'Invalid JSON':'Request failed'});});
app.listen(port,'127.0.0.1',()=>console.log('API http://127.0.0.1:'+port));
