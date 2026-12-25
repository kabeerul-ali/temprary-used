import { z } from 'zod';
const id=z.string().regex(/^[a-zA-Z0-9_-]{1,80}$/);
const frame=z.number().int().min(0).max(36000);
const vec=z.tuple([z.number().finite(),z.number().finite(),z.number().finite()]);
const range={startFrame:frame,endFrame:frame};
const scene=z.object({
 id,durationFrames:frame.min(1),environment:id,
 characters:z.array(z.object({id,asset:id,position:vec,rotationY:z.number().finite().optional(),path:z.array(z.object({frame,position:vec,rotationY:z.number().finite().optional()}).strict()).min(1).optional()}).strict()).max(100),
 camera:z.array(z.object({frame,position:vec,target:vec,fov:z.number().min(15).max(100).optional(),ease:z.enum(['linear','smooth','cut']).optional()}).strict()).min(1),
 actions:z.array(z.object({character:id,clip:id,...range}).strict()).max(1000),
 dialogues:z.array(z.object({speaker:id,audio:id,startFrame:frame,caption:z.string().max(1000)}).strict()).max(1000),
 audio:z.array(z.object({asset:id,...range,gain:z.number().min(0).max(2)}).strict()).max(1000)
}).strict();
export const projectSchema=z.object({
 schemaVersion:z.literal(1),title:z.string().min(1).max(200),
 output:z.object({width:z.number().int(),height:z.number().int(),fps:z.union([z.literal(24),z.literal(30)])}).strict(),
 seed:z.number().int(),scenes:z.array(scene).min(1).max(200)
}).strict().superRefine((p,ctx)=>{
 const issue=(path:(string|number)[],message:string)=>ctx.addIssue({code:'custom',path,message});
 if(![[1280,720],[720,1280],[1920,1080],[1080,1920]].some(([w,h])=>w===p.output.width&&h===p.output.height))issue(['output'],'Unsupported dimensions');
 const ids=new Set<string>();let total=0;
 p.scenes.forEach((s,i)=>{
 const path=['scenes',i];total+=s.durationFrames;
 if(ids.has(s.id))issue([...path,'id'],'Duplicate scene ID');ids.add(s.id);
 const chars=new Set<string>();s.characters.forEach((c,j)=>{if(chars.has(c.id))issue([...path,'characters',j],'Duplicate character');chars.add(c.id);c.path?.forEach((k,n)=>{if(k.frame>=s.durationFrames||(n===0?k.frame!==0:k.frame<=c.path![n-1].frame))issue([...path,'characters',j,'path',n],'Path frames must increase from zero within scene')})});
 s.camera.forEach((c,j)=>{if(c.frame>=s.durationFrames||(j===0?c.frame!==0:c.frame<=s.camera[j-1].frame))issue([...path,'camera',j],'Camera frames must increase from zero within scene')});
 s.actions.forEach((a,j)=>{if(!chars.has(a.character)||a.startFrame>=a.endFrame||a.endFrame>s.durationFrames)issue([...path,'actions',j],'Invalid action range or character')});
 s.dialogues.forEach((d,j)=>{if(!chars.has(d.speaker)||d.startFrame>=s.durationFrames)issue([...path,'dialogues',j],'Invalid speaker or start frame')});
 s.audio.forEach((a,j)=>{if(a.startFrame>=a.endFrame||a.endFrame>s.durationFrames)issue([...path,'audio',j],'Invalid audio range')});
 });
 if(total>p.output.fps*600)issue(['scenes'],'Maximum duration is 600 seconds');
});
export type Project=z.infer<typeof projectSchema>;
export function compileTimeline(input:unknown){
 const project=projectSchema.parse(input);let offset=0;
 const scenes=project.scenes.map(scene=>{const startFrame=offset;offset+=scene.durationFrames;return {...scene,startFrame,endFrame:offset}});
 return {project,scenes,totalFrames:offset,durationSeconds:offset/project.output.fps};
}
