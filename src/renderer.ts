import * as T from 'three';
import { sampleKeys } from './motion';
import type {Project} from './schema';
type Scene=Project['scenes'][number];
function mesh(g:T.BufferGeometry,color:number){const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.9}));m.castShadow=true;m.receiveShadow=true;return m;}
function box(w:number,h:number,d:number,c:number,x:number,y:number,z:number){const m=mesh(new T.BoxGeometry(w,h,d),c);m.position.set(x,y,z);return m;}
function character(asset:string){const g=new T.Group();g.add(box(.48,.65,.3,asset==='villager'?0x68533b:0x782b32,0,1.05,0));const head=mesh(new T.SphereGeometry(.22,16,12),0xa97655);head.position.y=1.6;g.add(head);const eyes:T.Mesh[]=[];for(const side of [-1,1]){const eye=mesh(new T.SphereGeometry(.035,8,8),0x171717);eye.position.set(side*.08,1.64,.195);g.add(eye);eyes.push(eye);}const mouth=box(.10,.025,.025,0x542b28,0,1.52,.205);g.add(mouth);const limbs:T.Group[]=[];for(const side of [-1,1]){const arm=new T.Group();arm.position.set(side*.32,1.32,0);arm.add(box(.15,.55,.17,0x782b32,0,-.23,0));g.add(arm);const leg=new T.Group();leg.position.set(side*.14,.72,0);leg.add(box(.2,.7,.22,0x283344,0,-.34,0));g.add(leg);limbs.push(arm,leg);}return {g,limbs,eyes,mouth,head};}
export class Renderer{
 private renderer:T.WebGLRenderer;private world=new T.Scene();private camera:T.PerspectiveCamera;private actors=new Map<string,ReturnType<typeof character>>();private scene:Scene;private fps:number;
 constructor(host:HTMLElement,scene:Scene,output:Project['output'],seed:number){
 this.scene=scene;this.fps=output.fps;this.renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});this.renderer.setSize(output.width,output.height);this.renderer.domElement.style.cssText='width:100%;height:auto;display:block';host.appendChild(this.renderer.domElement);this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;
 this.camera=new T.PerspectiveCamera(50,output.width/output.height,.1,100);this.world.background=new T.Color(0x18232e);this.world.fog=new T.FogExp2(0x253442,.065);
 this.world.add(new T.HemisphereLight(0x9bb9df,0x30251e,1.1));const moon=new T.DirectionalLight(0x8faeea,2);moon.position.set(-5,9,4);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);this.world.add(moon);
 const ground=box(60,.2,60,0x454237,0,-.1,0);this.world.add(ground);
 let state=seed>>>0;const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 for(let i=0;i<8;i++){const x=(i%2?1:-1)*(5+rand()*3),z=-Math.floor(i/2)*6;this.world.add(box(3,2.6,3,0x625043,x,1.3,z));const roof=mesh(new T.ConeGeometry(2.5,1.3,4),0x392b25);roof.rotation.y=Math.PI/4;roof.position.set(x,3.2,z);this.world.add(roof);this.world.add(box(.6,1.4,.08,0x251e1b,x,.7,z+1.53));}
 for(let i=0;i<24;i++){const x=(rand()-.5)*45,z=-5-rand()*30;const trunk=mesh(new T.CylinderGeometry(.13,.24,3,7),0x302923);trunk.position.set(x,1.5,z);this.world.add(trunk);const top=mesh(new T.ConeGeometry(1.4,3,7),0x26372f);top.position.set(x,3.5,z);this.world.add(top);}
 for(const x of [-3,3]){this.world.add(box(.12,3,.12,0x4e4034,x,1.5,0));const lamp=mesh(new T.SphereGeometry(.16,12,8),0xffb34d);(lamp.material as T.MeshStandardMaterial).emissive.setHex(0xff8b24);lamp.position.set(x,2.8,0);this.world.add(lamp);const light=new T.PointLight(0xff9b42,35,12);light.position.copy(lamp.position);this.world.add(light);}
 for(const c of scene.characters){const actor=character(c.asset);actor.g.position.set(...c.position);this.world.add(actor.g);this.actors.set(c.id,actor);}
 }
 render(frame:number,audio:readonly {id:string;duration:number}[]=[]){const f=Math.max(0,Math.min(this.scene.durationFrames-1,Math.floor(frame)));const {a,b,t}=sampleKeys(this.scene.camera,f);
 const v=(x:number[],y:number[])=>new T.Vector3(x[0],x[1],x[2]).lerp(new T.Vector3(y[0],y[1],y[2]),t);
 this.camera.position.copy(v(a.position,b.position));this.camera.lookAt(v(a.target,b.target));this.camera.fov=(a.fov??50)+((b.fov??50)-(a.fov??50))*t;this.camera.updateProjectionMatrix();
 for(const c of this.scene.characters){const actor=this.actors.get(c.id)!;actor.g.position.set(...c.position);actor.g.rotation.y=c.rotationY??0;
 if(c.path){const k=sampleKeys(c.path,f);actor.g.position.copy(new T.Vector3(...k.a.position).lerp(new T.Vector3(...k.b.position),k.t));const r=k.a.rotationY??c.rotationY??0;const end=k.b.rotationY??r;actor.g.rotation.y=r+Math.atan2(Math.sin(end-r),Math.cos(end-r))*k.t;}
 const action=this.scene.actions.find(x=>x.character===c.id&&x.startFrame<=f&&f<x.endFrame);const elapsed=(f-(action?.startFrame??0))/this.fps;const speed=action?.clip==='run'?10:action?.clip==='walk'?5:0;const blend=action?Math.min(1,(f-action.startFrame+1)/4,(action.endFrame-f)/4):0;const swing=Math.sin(elapsed*speed)*(speed ? .65 : 0)*blend;
 actor.limbs.forEach((l,i)=>{l.rotation.set(swing*(i===0||i===3?1:-1),0,0)});actor.head.rotation.set(0,0,0);actor.mouth.scale.y=1;
 if(action?.clip==='wave')actor.limbs[2].rotation.z=blend*(2.4+.25*Math.sin(elapsed*9));
 if(action?.clip==='point')actor.limbs[2].rotation.x=-Math.PI/2*blend;
 if(action?.clip==='nod')actor.head.rotation.x=Math.sin(elapsed*6)*.22*blend;
 if(action?.clip==='fear'){actor.limbs[0].rotation.x=-1.1*blend;actor.limbs[2].rotation.x=-1.1*blend;actor.mouth.scale.y=1+2*blend;}
 const speaking=this.scene.dialogues.some(d=>d.speaker===c.id&&f>=d.startFrame&&f<d.startFrame+(audio.find(a=>a.id===d.audio)?.duration??0)*this.fps);if(speaking)actor.mouth.scale.y=1+Math.abs(Math.sin(f*.8))*3;
 const blink=(f+this.scene.characters.indexOf(c)*17)%Math.round(this.fps*4);actor.eyes.forEach(e=>e.scale.y=blink<3?.12:1);
 }
 this.renderer.render(this.world,this.camera);}
 dispose(){this.world.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>m.dispose());}});this.renderer.dispose();this.renderer.domElement.remove();}
}
