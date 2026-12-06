# Blades & Blasters

React/TypeScript rulebook, player tools, and GM tools for the Blades & Blasters tabletop RPG. The site is built with Vite and deployed to GitHub Pages.

## Local development

Use Node.js 22 and the pnpm version specified in `package.json` (Corepack can activate it).

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Other commands:

```sh
pnpm check                    # Full application TypeScript check
node scripts/smoke-test.mjs   # Core logic and data checks, no browser needed
pnpm build                    # Generate dist/public and the optional Node server
pnpm preview                  # Preview the production client
pnpm start                    # Serve the built site using Express
```

The GitHub Actions workflow builds from source and publishes `dist/public` on pushes to `main`. The supplied `dist/` snapshot has been retained unchanged for compatibility; rebuild it before publishing the refactored source. The refactor does not change the deployment workflow, dependency versions, public paths, or redirects.

## Repository map

| Location | Responsibility |
|---|---|
| `client/src/main.tsx`, `App.tsx` | React entry point, providers, routes |
| `client/src/components/Layout.tsx` | Site layout and navigation |
| `client/src/pages/` | Routed rulebook pages and tools |
| `client/src/components/` | Shared page components and UI primitives |
| `client/src/components/operation-planner/` | Planner fields, clock displays, record editors, export dialog |
| `client/src/lib/operationPlanner.ts` | Planner model, import validation, clocks, exports, EP integration |
| `client/src/lib/operationPlannerPersistence.ts` | Planner startup storage reads, filenames and file downloads |
| `client/src/lib/equipmentConfiguration.ts` | Equipment configuration calculations |
| `client/src/lib/siteSearch.ts` | Search index and ranking |
| `client/src/lib/ruleSections.ts`, `quickReference.ts`, `glossary.ts` | Core rule presentation and references |
| `client/src/lib/pregeneratedCharacters.ts` | Pregenerated character data |
| `client/src/lib/game-data/` | Canonical game data and related types (see below) |
| `client/public/` | Downloadable resources, faction icons, SPA 404 fallback |
| `server/`, `vite.config.ts`, `.github/workflows/` | Hosting and build configuration |
| `scripts/` | Source snapshot export and core smoke checks |

## Editing game content

`client/src/lib/gameData.ts` is now a compatibility barrel. Existing TypeScript imports continue to work; edit the actual definitions under `client/src/lib/game-data/`.

| Module | Contents |
|---|---|
| `classes.ts`, `class-types.ts` | Class/subclass definitions and types |
| `class-accents.ts` | Class accent presentation map |
| `stances.ts` | Fighting styles and lightsaber stances |
| `force-abilities.ts`, `gadgets.ts`, `skills.ts` | Ability and skill lists |
| `rules.ts` | Conditions, core/special rules, supplies |
| `weapons.ts`, `armor.ts` | Equipment, modifications and compatibility helpers |
| `items.ts` | Item catalogue |
| `speeders.ts`, `ships.ts` | Vehicles, modules and vehicle rules |
| `talents.ts` | Talent trees |
| `enemies.ts` | Enemy statblocks, traits and encounter budget calculations |
| `guides.ts` | GM, player, subclass and 5e transition guidance |
| `changelog.ts` | Version history |

Some downstream tools (including the supplied balance lab) parse raw TypeScript declarations rather than importing modules. Export a standalone snapshot when such a tool needs a flat source file:

```sh
node scripts/export-game-data.mjs /path/to/gameData.snapshot.ts
```

Without an output path, the script writes to stdout. The generated snapshot contains the current definitions; it is not intended to replace the balance lab's frozen historical snapshot unless you explicitly intend to test the current ruleset. Do not commit generated snapshots alongside the canonical modules. If new cross-module imports are introduced into the data modules, update the snapshot exporter as needed and rerun its smoke checks.

## Maintenance notes

- Keep stable IDs, route paths, storage keys, and persisted operation schema compatible unless intentionally making a migration.
- Put rule definitions in the appropriate domain module and reuse the existing configuration, search, and planner helpers rather than duplicating calculations in pages.
- Keep CSS and the planner's validation/export boundaries intact when modifying the UI.
- Run the smoke checks, full type check, build, and browser checks before deployment. Smoke checks cover only non-React core functionality; they are not a substitute for browser tests.
- `.manus-logs/` and environment files are ignored. The original Manus development integration and dependencies remain in place to avoid changing the local development environment.

See `REFACTOR_REPORT.md` for the scope, validation results, and remaining verification tasks for this particular refactor.
