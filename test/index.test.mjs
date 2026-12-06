import test from 'node:test';import assert from 'node:assert/strict';
import {createTimer,start,pause,elapsed,restore,checkpoint} from '../src/index.mjs';
test('resume after background',()=>{const s=start(createTimer(),100);assert.equal(elapsed(restore(JSON.stringify(s)),5100).elapsedMs,5000)});
test('pause and restart',()=>{const s=pause(start(createTimer(),100),1100).snapshot;assert.equal(elapsed(start(s,5000),6000).elapsedMs,2000)});
test('idempotent start',()=>assert.equal(start(start(createTimer(),10),20).startedAt,10));
test('rollback never subtracts',()=>{const s=start(createTimer(),100);assert.deepEqual(elapsed(s,90),{elapsedMs:0,clockRollback:true});assert.equal(checkpoint(s,90).snapshot.startedAt,100)});
test('invalid state rejected',()=>assert.throws(()=>restore('{"version":1,"elapsedMs":-1,"startedAt":null}')));
test('checkpoint no double counting',()=>{const s=checkpoint(start(createTimer(),100),500).snapshot;assert.equal(elapsed(s,900).elapsedMs,800)});
