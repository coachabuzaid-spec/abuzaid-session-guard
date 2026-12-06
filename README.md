# abuzaid-session-guard
Coach Abuzaid Open Source Labs — Experimental public alpha. Not production-ready.

Clock-injected session timer core for foreground/background restoration

The timer stores elapsed time plus the last wall-clock anchor; it does not rely on background intervals. Persist snapshots in an application-owned durable store and restore them on resume. Backward clock changes are reported and never subtract elapsed time; forward clock jumps cannot be distinguished from true elapsed time without an independent time source. This is a timer core, not a native background service.

Run npm test (Node.js 20+). No runtime dependencies. Review documentation, licenses, security and test coverage before a stable release.

## Release status
This repository is an early open-source preview by Coach Abuzaid Open Source Labs. The current functionality is deliberately limited to the documented scope. Passing unit tests is not evidence of clinical safety, security certification, browser compatibility or production readiness. The previous alpha.2 is published on npm; alpha.3 publication is pending. No guarantees are made.

## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Adds persistence, idempotent start, rollback and overflow regression tests. Forward wall-clock jumps still require an independent time source.
