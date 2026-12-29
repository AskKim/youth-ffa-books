# Changelog

## 0.1.0-alpha.3 (2026-12-29)

- Rewrote `@engine/*` imports to `@askkim/offline-pwa-engine/engine/*` and shared host imports to `@askkim/pedigree-host/*` (0 file(s) updated).
- Synced README version and remaining host-dependency list with `PLUGIN_MANIFEST`.

## 0.1.0-alpha.2 (2026-12-29)

- Added `@askkim/pedigree-host` peer dependency for the 9 shared host contracts.
- Rewrote `@utils/useAccessibleDialog` and `@utils/useAsyncSubmitLock` imports to `@askkim/offline-pwa-engine/react/*` (0 file(s) updated).

## 0.1.0-alpha.1 (2026-12-29)

- Initial Alpha V1 extraction from `AskKim/A3-5` (`moduleId: youth-ffa-books`, 0 source file(s)).
- Added compiled `dist/` manifest entrypoint and zero-dependency Node verification test.
- Added thin, non-hardcoded GitHub Actions workflows reusing `AskKim/offline-pwa-engine`.
