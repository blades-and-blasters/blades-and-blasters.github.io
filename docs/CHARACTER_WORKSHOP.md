# Character Workshop (prototype)

Route: `/character-workshop`. Accessible from Character & Abilities, the home dashboard, Character Creation and Rules Search.

## Planning model

Builds are independent drafts for levels 1–18. Change class/level at any time. Starting ability scores are separate from level-specific ASIs; lowering the level suspends future ASIs and subclass mechanics without deleting the underlying choices. Talent selections are per build (not the separate general talent planner). Only the selected subclass’s tree is displayed. Other trees’ saved selections remain dormant and do not affect statistics, points, warnings, comparisons or text summaries. A selected subclass can preview its tree before level 3; talents cannot be edited or applied until the subclass unlocks. Class changes clear the active subclass/style but retain other experimental choices, so review warnings and inactive selections. Each equipped gadget also reserves inventory capacity; stored but unequipped gadgets can be configured separately. Slot allocations beyond a gadget's base cost are manual and must be checked against its rule text. Companion Droid allocation follows the shared level-based budget; HP and specialized attacks are not computed.

The pure calculation module reads canonical catalogs and explicit progression profiles. HP assumes maximum first Hit Die and rounded-up averages afterward, with a manual adjustment. Base movement defaults to 30ft and can be overridden. The calculations cover basic ability scores/modifiers, proficiency, saves, skills (including Tradecraft and Shadow expertise), armor, initiative, normal weapon attacks, Force/Gadget modifiers, core resources and selected unconditional effects. Weapon attacks are evaluated individually; they are not a dual-wield, damage-per-round or situational combat simulator. Equipment uses the shared configuration calculator. Total credits reflect known catalogue prices, not starting equipment entitlement or purchasing power.

Advisory checks are intentionally not a comprehensive legality checker. Conditional effects and unimplemented interactions (talent/stance thresholds, specialized modifications, free/upgraded gadgets, personal mutagenics and other niche features) are represented in their rules text or can be noted manually. No rules have been changed.

## Persistence

`bb.character-workshop.v1` stores a versioned library. Autosave is local to the browser. No server, login or dependency is required. If storage fails, export JSON; if saved data is unreadable, automatic saving pauses until explicitly enabled. Import validates the complete library and creates new IDs, never overwriting existing builds. The current build or entire library can be exported; copy/read-only text summaries are available. Maximum 200 builds. The browser may clear local data. Export valuable drafts.

## Checks

Run `node scripts/smoke-test.mjs` for strict pure-module compilation, 288 class/subclass/level cases, targeted formulas, progression rollback, resource and droid checks, persistence/import validation, and mocked interaction handlers. The existing encounter generator tests remain independent. Mocked handlers do not establish browser rendering or a production build.
