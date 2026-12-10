const int=(v)=>Number.isSafeInteger(v)&&v>=0;
const time=(v)=>{if(!int(v))throw new RangeError('timestamp must be a nonnegative safe integer');return v};
function check(s){if(!s||s.version!==1||!int(s.elapsedMs)||!(s.startedAt===null||int(s.startedAt)))throw new TypeError('invalid timer snapshot');return s}
export function createTimer(){return {version:1,elapsedMs:0,startedAt:null}}
export function elapsed(s,now){check(s);time(now);const rollback=s.startedAt!==null&&now<s.startedAt;const elapsedMs=s.elapsedMs+(s.startedAt===null?0:Math.max(0,now-s.startedAt));if(!int(elapsedMs))throw new RangeError('elapsed overflow');return {elapsedMs,clockRollback:rollback}}
export function start(s,now){check(s);time(now);return s.startedAt===null?{...s,startedAt:now}:{...s}}
export function pause(s,now){const r=elapsed(s,now);return {snapshot:{version:1,elapsedMs:r.elapsedMs,startedAt:null},clockRollback:r.clockRollback}}
export function restore(json){return {...check(JSON.parse(json))}}
export function checkpoint(s,now){const r=elapsed(s,now);return {snapshot:{version:1,elapsedMs:r.elapsedMs,startedAt:s.startedAt===null?null:Math.max(now,s.startedAt)},clockRollback:r.clockRollback}}

// Reconcile a running snapshot using a caller-verified independent elapsed interval.
// Never infer elapsed time from a forward/backward wall-clock change.
export function reconcile(s,now,verifiedDeltaMs){
  check(s);time(now);time(verifiedDeltaMs);
  if(s.startedAt===null){
    if(verifiedDeltaMs!==0)throw new RangeError('paused timer cannot accrue time');
    return {snapshot:{version:1,elapsedMs:s.elapsedMs,startedAt:null},wallClockDeltaMs:null,clockDiscrepancy:false};
  }
  const total=s.elapsedMs+verifiedDeltaMs;
  if(!int(total))throw new RangeError('elapsed overflow');
  const wallClockDeltaMs=now-s.startedAt;
  return {snapshot:{version:1,elapsedMs:total,startedAt:now},wallClockDeltaMs,clockDiscrepancy:wallClockDeltaMs!==verifiedDeltaMs};
}
