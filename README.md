# abuzaid-session-guard
Coach Abuzaid Open Source Labs — Stable Node.js API for the limited documented scope.

Clock-injected session timer core for foreground/background restoration

The timer stores elapsed time plus the last wall-clock anchor; it does not rely on background intervals. Persist snapshots in an application-owned durable store and restore them on resume. Backward clock changes are reported and never subtract elapsed time; forward clock jumps cannot be distinguished from true elapsed time without an independent time source. This is a timer core, not a native background service.

Run npm test (Node.js 20+). No runtime dependencies. Review integration requirements before production use.

## Release status

A deterministic, clock-injected timer state core. The caller supplies timestamps and owns persistence. A forward wall-clock jump cannot be distinguished from true elapsed time; this is not an OS background service.

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser smoke checks on Chrome and Edge only; no claim of native device support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-session-guard/releases/download/v1.0.0/abuzaid-session-guard-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Adds persistence, idempotent start, rollback and overflow regression tests. Forward wall-clock jumps still require an independent time source.

## 1.1.0-beta.1: independent clock reconciliation

The additive reconcile(snapshot, now, verifiedDeltaMs) function lets the host explicitly supply a verified elapsed interval since the snapshot anchor. It reanchors a running timer to the new wall clock without counting a wall-clock jump. It returns a discrepancy flag and never changes the original snapshot. Paused timers require zero delta. The caller must establish the independent interval; do not supply a guessed interval or use a process-relative clock across a restart without a valid continuity source. Existing 1.0 APIs remain unchanged. This beta is not the stable release.
