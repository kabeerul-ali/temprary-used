export function sampleKeys<T extends {frame:number;ease?:'linear'|'smooth'|'cut'}>(keys:readonly T[],frame:number){
 if(!keys.length)throw new Error('Empty keyframes');
 let a=keys[0],b=a;
 for(const k of keys){if(k.frame<=frame){a=k;b=k}else{b=k;break}}
 let t=b.frame===a.frame?0:Math.max(0,Math.min(1,(frame-a.frame)/(b.frame-a.frame)));
 if(b.ease==='smooth')t=t*t*(3-2*t);if(b.ease==='cut')t=0;
 return {a,b,t};
}
