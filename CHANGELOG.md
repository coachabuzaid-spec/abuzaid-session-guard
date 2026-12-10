## 1.1.0-beta.1

- Add explicit independent-clock reconciliation with regression coverage. Existing APIs unchanged.

# Changelog

## 1.0.0
First scoped stable Node.js API release. No functional changes from qualified alpha.3. A deterministic, clock-injected timer state core. The caller supplies timestamps and owns persistence. A forward wall-clock jump cannot be distinguished from true elapsed time; this is not an OS background service.

## 0.1.0-alpha.3
Adds persistence, idempotent start, rollback and overflow regression tests. Forward wall-clock jumps still require an independent time source.

## 0.1.0-alpha.2
Initial public preview.
