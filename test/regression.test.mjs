import test from 'node:test';import assert from 'node:assert/strict';import * as m from '../src/index.mjs';
test('resume persisted running clock after interruption',()=>{let s=m.start(m.createTimer(),100);s=m.checkpoint(s,200).snapshot;s=m.restore(JSON.stringify(s));assert.equal(m.elapsed(s,400).elapsedMs,300)});
test('repeated start does not reset anchor',()=>{const s=m.start(m.createTimer(),100);assert.deepEqual(m.start(s,200),s)});
test('checkpoint handles backward clock without double counting',()=>{const s=m.start(m.createTimer(),100);const a=m.checkpoint(s,200).snapshot;const b=m.checkpoint(a,150);assert.equal(b.clockRollback,true);assert.equal(m.elapsed(b.snapshot,250).elapsedMs,150)});
test('elapsed overflow is rejected',()=>assert.throws(()=>m.elapsed({version:1,elapsedMs:Number.MAX_SAFE_INTEGER,startedAt:0},1),RangeError));
