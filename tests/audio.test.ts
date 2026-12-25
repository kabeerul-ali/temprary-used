import {test} from 'node:test';import assert from 'node:assert/strict';import {planAudio} from '../src/audio-server';import {projectSchema} from '../src/schema';
const p=projectSchema.parse({schemaVersion:1,title:'Audio',output:{width:1280,height:720,fps:24},seed:1,scenes:[{id:'s',durationFrames:120,environment:'village',characters:[{id:'hero',asset:'villager',position:[0,0,0]}],camera:[{frame:0,position:[0,2,5],target:[0,1,0]}],actions:[],dialogues:[{speaker:'hero',audio:'line',startFrame:24,caption:'Hello'}],audio:[]}]});
const asset={id:'line',file:'voices/line.wav',path:'line.wav',kind:'voice' as const,license:'original',duration:2};
test('voice timing',()=>assert.equal(planAudio(p,[asset])[0].start,1));
test('reject voice overflow',()=>assert.throws(()=>planAudio(p,[{...asset,duration:5}])));
