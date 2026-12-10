import test from 'node:test';
import assert from 'node:assert/strict';
import {createTimer,start,pause,elapsed,checkpoint,restore,reconcile} from '../src/index.mjs';
test('forward wall jump uses independent interval',()=>{
 const s=start(createTimer(),1000);
 const r=reconcile(s,3601000,5000);
 assert.equal(r.snapshot.elapsedMs,5000);
 assert.equal(r.clockDiscrepancy,true);
 assert.equal(elapsed(r.snapshot,3602000).elapsedMs,6000);
 assert.equal(s.elapsedMs,0);
});
test('backward clock reanchors with verified elapsed',()=>{
 const s=start(createTimer(),1000);
 const r=reconcile(s,100,250);
 assert.equal(r.wallClockDeltaMs,-900);
 assert.equal(r.snapshot.elapsedMs,250);
 assert.equal(elapsed(r.snapshot,200).elapsedMs,350);
});
test('unchanged clock and zero delta',()=>{
 assert.equal(reconcile(start(createTimer(),100),100,0).clockDiscrepancy,false);
});
test('paused snapshots do not accrue',()=>{
 const s=pause(start(createTimer(),100),200).snapshot;
 assert.deepEqual(reconcile(s,10000,0).snapshot,s);
 assert.throws(()=>reconcile(s,10000,1),RangeError);
});
test('checkpoint and reconcile do not double count',()=>{
 let s=checkpoint(start(createTimer(),100),200).snapshot;
 s=restore(JSON.stringify(s));
 s=reconcile(s,10000,300).snapshot;
 assert.equal(elapsed(s,10100).elapsedMs,500);
});
test('invalid intervals and overflow are rejected',()=>{
 const s=start(createTimer(),1);
 for(const v of [-1,1.5,Infinity,NaN,'100',null])assert.throws(()=>reconcile(s,2,v),RangeError);
 assert.throws(()=>reconcile({version:1,elapsedMs:Number.MAX_SAFE_INTEGER,startedAt:0},1,1),RangeError);
});