import express from 'express';
import { config } from './config';
import { compileTimeline } from './schema';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const exec=promisify(execFile);
const app=express();
app.use(express.json({limit:'2mb'}));
app.get('/api/health',async(_req,res)=>{
 const check=async(path:string)=>{try{await exec(path,['-version'],{timeout:5000});return true}catch{return false}};
 res.json({status:'ok',ffmpeg:await check(config.FFMPEG_PATH),ffprobe:await check(config.FFPROBE_PATH)});
});
app.post('/api/validate',(req,res)=>{try{res.json({valid:true,...compileTimeline(req.body)})}catch(e){res.status(400).json({valid:false,error:e instanceof Error?e.message:'Invalid project'})}});
app.use(express.static('dist'));
app.listen(config.PORT,config.HOST,()=>console.log('Studio: http://'+config.HOST+':'+config.PORT));
