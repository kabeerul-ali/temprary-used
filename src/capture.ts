import {Renderer} from './renderer';
import {compileTimeline,type Project} from './schema';
type Audio={id:string;duration:number};
export function installCapture(root:HTMLElement){
 let renderer:Renderer|undefined;let project:Project;let audio:Audio[]=[];let sceneIndex=-1;
 document.body.style.cssText='margin:0;overflow:hidden;background:black';
 root.style.cssText='position:relative;overflow:hidden';
 const host=document.createElement('div');root.append(host);
 const caption=document.createElement('div');caption.style.cssText='position:absolute;bottom:6%;left:8%;right:8%;text-align:center;color:white;font-family:Arial,Nirmala UI,sans-serif;font-weight:bold;text-shadow:0 2px 5px black;background:rgba(0,0,0,.55);white-space:pre-wrap;overflow-wrap:anywhere';root.append(caption);
 const api={init(input:unknown,assets:Audio[]){renderer?.dispose();renderer=undefined;sceneIndex=-1;project=compileTimeline(input).project;audio=assets;root.style.width=project.output.width+'px';root.style.height=project.output.height+'px';caption.style.fontSize=Math.round(project.output.height*.045)+'px';},frame(index:number,f:number){const s=project.scenes[index];if(index!==sceneIndex){renderer?.dispose();renderer=new Renderer(host,s,project.output,project.seed);sceneIndex=index}renderer!.render(f,audio);caption.textContent=s.dialogues.filter(d=>f>=d.startFrame&&f<d.startFrame+(audio.find(a=>a.id===d.audio)?.duration??0)*project.output.fps).map(d=>d.caption).join('\n');}};
 Object.assign(window,{videoCapture:api});
}
