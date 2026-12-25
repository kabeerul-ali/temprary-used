import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compileTimeline} from '../src/schema';
const fixture=()=>({schemaVersion:1,title:'Test',output:{width:1280,height:720,fps:24},seed:1,scenes:[{id:'s1',durationFrames:120,environment:'village',characters:[],camera:[{frame:0,position:[0,2,5],target:[0,1,0]}],actions:[],dialogues:[],audio:[]}]});
test('compiles frame timeline',()=>{const p=compileTimeline(fixture());assert.equal(p.totalFrames,120);assert.equal(p.durationSeconds,5)});
test('rejects unsupported dimensions',()=>{const p=fixture();p.output.width=123;assert.throws(()=>compileTimeline(p))});
test('rejects traversal asset IDs',()=>{const p=fixture();p.scenes[0].environment='../secret';assert.throws(()=>compileTimeline(p))});
test('rejects duplicate scenes',()=>{const p=fixture();p.scenes.push(p.scenes[0]);assert.throws(()=>compileTimeline(p))});
