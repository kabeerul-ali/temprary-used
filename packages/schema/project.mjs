import {z} from 'zod';
import {aliases} from './voice-aliases.mjs';
export {aliases};
export const Project=z.object({title:z.string().trim().min(1).max(100),visibility:z.enum(['public','private','unlisted']),description:z.string().max(5000),tags:z.array(z.string().min(1)).max(50),video:z.enum(['short','long']),duration:z.number().finite().positive().max(600),html_canva:z.string().min(1).max(2000000),voices:z.array(z.object({character_voice:z.enum(aliases),speech:z.string().trim().min(1).max(5000),start_time:z.number().finite().nonnegative()}).strict()).max(200)}).strict().superRefine((p,c)=>{p.voices.forEach((v,i)=>{if(v.start_time>=p.duration)c.addIssue({code:'custom',path:['voices',i,'start_time'],message:'Must start before video ends'});});});
