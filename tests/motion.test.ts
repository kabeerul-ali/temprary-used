import {test} from 'node:test';import assert from 'node:assert/strict';import {sampleKeys} from '../src/motion';
test('absolute seek is independent of previous frame',()=>{const keys=[{frame:0},{frame:10}];const a=sampleKeys(keys,5);sampleKeys(keys,9);assert.deepEqual(sampleKeys(keys,5),a);assert.equal(a.t,.5)});
test('cut holds until key',()=>{const keys=[{frame:0},{frame:10,ease:'cut' as const}];assert.equal(sampleKeys(keys,9).t,0);assert.equal(sampleKeys(keys,10).a.frame,10)});
