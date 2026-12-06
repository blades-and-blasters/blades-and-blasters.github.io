# Behavior-preserving refactor — handoff

## Scope

This refactor is based on the uploaded repository ZIP, not a live checkout. No ruleset release, balance changes, features, layout changes, or deployment were requested or performed.

- Moved all 90 top-level game data/type/helper declarations into 17 domain modules; the original `gameData.ts` path now re-exports them.
- Extracted the Operation Planner into six modules (its existing routed page plus five new files) and removed unused imports. Planner model and CSS remain unchanged. All 22 original planner declarations were retained; formatting and module boundaries changed, not behavior.
- Removed 57 TypeScript files unreachable from the actual `client/src/main.tsx` entry point, following local imports, re-exports and type imports. These include 49 unused generic UI primitives, three unused hooks, two unused generic components, and three unrouted/obsolete pages. The obsolete page shell had broken relative imports; the legacy feats page referenced exports no longer present in `gameData.ts`. The old combat rules page was not the routed rules page. See `REFACTOR_REMOVED_FILES.txt` for the complete list.
- Removed two historical Manus log files and added ignore patterns for development logs, dependency folders, compiler caches and environment files.
- Removed an unused Vite base-path variable and its misleading comment. Actual `base: '/'`, server settings, plugins and aliases remain unchanged.
- Added a README, standalone data snapshot exporter and dependency-free-beyond-existing-TypeScript smoke check.

## Validation performed

| Check | Result |
|---|---|
| Game data declarations | 90/90 exact declaration-text matches, including all literal rules and numeric values |
| Runtime game data | 41/41 export names match; all non-function values deep-equal, including array order |
| Planner declarations | 22/22 structurally equivalent emitted JavaScript, disregarding relocation/export modifiers and formatting |
| Client syntax | 84 remaining TypeScript/TSX files parsed successfully |
| Local imports | 201 local dependency edges resolve; all 84 client TypeScript files reachable |
| Core TypeScript compilation | Original and refactored core data, equipment, operation, and search logic compiled under strict TypeScript; new persistence module and flat snapshot compile too |
| Encounter budgets | 1,944 two-character level/difficulty combinations match original |
| Equipment compatibility | 1,056 weapon/armor modification pairs match original |
| Equipment configuration | 1,223 single-upgrade combinations and all base configurations match original |
| Search | All 1,393 search entries, category list, and 10 sample queries match original |
| Planner core | Example operation parsing, GM/player exports, and clock actions match original |
| New smoke suite | Passed with Node 22 and available TypeScript compiler |
| Preserved files | Routes, CSS, public downloads, deployment workflow, package manifest, lockfile, server, shared files, patches, redirects and existing dist verified byte-for-byte unchanged |

## Deliberate limitations / verification still required

- The environment lacked the installed project dependency tree and pnpm, and npm registry DNS resolution failed. A full `pnpm install`, `pnpm check`, `pnpm build`, browser interaction test, and visual comparison could not be run. The available global TypeScript compiler was used for core checks, not a substitute for the locked dependency versions.
- `dist/` is deliberately retained exactly as uploaded. It is **not** a newly generated build of this refactor. The existing GitHub Pages workflow rebuilds it on deployment. No stale bundles were deleted, since the existing prebuilt snapshot may be used independently.
- Dependency manifests and the lockfile are deliberately unchanged. Unused UI packages may remain; pruning them safely needs a fresh lockfile install and build. The active Manus development plugins are retained.
- The game data barrel preserves module imports, not tools that read its raw file text. `scripts/export-game-data.mjs` produces a standalone snapshot for those tools. The separate historical balance lab was inspected for its raw parsing approach, not updated or rerun.
- The extracted planner still contains some long JSX expressions. They were not rewritten into additional components or reformatted aggressively in order to avoid changing markup, text whitespace, state lifecycle or event behavior.
- Removed files may contain useful historical ideas, but none was part of the current client import graph. They remain available in the original uploaded ZIP or upstream history.

Before deploying: install the locked dependencies, run `pnpm check`, `node scripts/smoke-test.mjs`, `pnpm build`, and test navigation, deep links, the planner's saved data/import/export/clock controls, equipment calculator, and search in a browser. Verify the intended visual parity before merging. No claims of complete end-to-end equivalence are made without these checks.
