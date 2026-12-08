# Encounter generation (v0.3.45)

## Use

On `/encounter-calculator`, set the party size, levels and difficulty as usual. The generator uses the resulting EP budget (not a second budget). Select a rated faction and press **Generate encounter**. Results replace unlocked enemy quantities and remain fully editable with the calculator's existing controls. The original copy/export format is unchanged. A lock fixes the entire current quantity of that enemy type for the next generation; unlock or manually adjust the quantity to change it. Reset clears both the roster and its locks. The generator and catalogue filters are independent until a roster is applied, when the catalogue switches to that faction. No browser storage is added.

- Hard constraints: one faction, positive integer EP, exact locked quantities, Boss preference, optional maximum total enemy count, nonempty roster. Only rated enemies are eligible.
- The target band is `ceil(9 * budget / 10)` through `floor(11 * budget / 10)`, inclusive. Either side of the target is acceptable.
- Composition modes are preferences, not hard constraints. Horde favors more cheaper enemies; Mixed favors complementary roles and faction doctrine; Elite favors fewer expensive enemies; Command Group favors leadership with subordinates. Boss Require means at least one Boss, Exclude means none. Automatic permits either; multiple bosses receive a scoring penalty and a review note, not a prohibition.
- If the other constraints permit a roster but the target band is unreachable, the closest EP alternative is previewed, and is only applied when the GM presses **Use this roster anyway**. If constraints conflict, the generator explains why and leaves the roster unchanged. Changing controls, party budget or roster invalidates stale previews.
- Generated rosters are suggestions, not combat simulations. Large formations, multiple commanders/bosses, weak commander support and certain special enemy preparation requirements receive reminders. No reinforcement or retinue EP is added invisibly. Assign SpecForce specializations before running combat; the generator returns quantities, not stat block variants.

## Implementation

`client/src/lib/encounterGenerator.ts` is a pure, seedable module. It reads canonical enemy IDs, costs, factions and traits from `game-data/enemies.ts`. `encounterProfiles.ts` stores generation-only roles and preferences for the eight existing factions (70 rated enemies), with defaults for future factions and enemies. For example, Droid Forces favor larger infantry formations, clones favor coordinated infantry/specialists, Imperial mixed groups favor infantry/vehicle combinations, and Rebels favor mobile specialists. Force Users favor small groups. Beasts favor same-species packs or solitary creatures. None of these preferences modifies game rules or encounter EP calculations.

Reachability is exact: two bitsets per possible additional enemy count represent reachable EP totals without/with a Boss. Locked enemy types are removed from the candidate pool and their exact costs/counts carried into every candidate. The algorithm computes the feasible interval and closest feasible alternatives, then samples up to 96 candidate rosters by backtracking only through reachable states. It deduplicates them, scores composition and doctrine, and selects with weighted randomness. Thus a poor random draw cannot produce a false "no matching encounter" result. Exact EP is only a small scoring factor inside the tolerance. The upper bound includes the largest eligible enemy beyond the target band to allow a closest feasible alternative. This supports the current calculator's maximum budget of 2,160 EP (12 level-18 characters at 200%).

`client/src/components/EncounterGenerator.tsx` owns generation controls and feedback. `EncounterCalculatorPage.tsx` continues to own the selected roster, lock selection, budget calculation, manual editing and copy/export. No external dependency was added. The application TypeScript target is now ES2022 (consistent with the existing Vite/Node configuration and modern browser support), for modern collection iteration and BigInt operations.

### Beasts

The generator first enumerates all feasible single-species rosters under the current budget tolerance, Boss settings, maximum count and exact locks. If any exists, a weighted random pure roster is returned. Horde favors larger packs; Mixed favors intermediate counts (not mixed species); Elite favors smaller packs or solitary high-EP beasts. The number of feasible quantities per species is normalized to avoid accidentally favoring cheap species. Command Group is unavailable. Switching from Command Group to Beasts resets the style to Mixed.

If no pure roster fits, the existing exact reachability algorithm remains available. It samples feasible rosters and prioritizes the fewest distinct species among the sampled candidates, with an additional composition penalty for multiple bosses. Mixed rosters are explicitly flagged. The number of distinct species is a preference within the fallback sample, not a proof of global minimal diversity. Exact locks are never increased silently; locking a single type at a quantity outside the band may force mixing. When the EP band is impossible, the original closest-EP guarantee and explicit preview acceptance still apply.

## Repeatable verification

```
pnpm test             # Existing core suite plus generator/handler tests
pnpm test:encounters  # Generator and handler tests only
pnpm check            # Full application type check (requires installed dependencies)
pnpm build            # Production build
pnpm preview          # Browser smoke test
```

Executed on Node 22 using the available global TypeScript compiler because the package registry was not reachable. Existing strict core compilation/snapshot/EP/equipment/search/reference/planner checks passed. New tests compile the generator in strict mode and compare feasibility and closest fallback against a separate integer-DP oracle, rather than testing the generator against itself.

Final v0.3.45 deterministic core test results:

- 4,963 generation calls: 4,215 within-band results, 682 closest alternatives, 66 impossible/invalid cases. All passed.
- 2,484 cases across every level, difficulty, faction and supported mode for four-character parties, 720 randomized mixed-level parties and restriction sets, additional Beast-specific boundary cases and variety checks.
- In 1,043 successful Beast cases where an independently enumerated pure roster existed, every result was single-species. The 57 successful mixed results occurred only when pure rosters were impossible under the restrictions. Existing boss, count, lock and closest-EP guarantees passed.
- At 200 EP, 100 varied seeds per Beast mode yielded 15, 11 and 9 distinct rosters for Horde, Mixed and Elite, respectively. Mean counts were 37.9, 9.65 and 4.59. Large rosters still receive the existing warning; use maximum count to limit GM workload.
- All four military factions retained their original generation preferences, results for the existing 800 variety samples, and commander behavior. Handler tests covered switching to Beasts, resetting Command Group, and applying a pure roster.
- No dependency or lockfile changes. The nine new enemy stat blocks, Beast trait, and new changelog entry are the only canonical data additions.

Full React application type check, Vite production build and actual browser rendering were not verified (dependencies are not installed). The prior combat lab tested the original beast drafts and calibrated the Skriton/Gundark EP; the revised Gorger, Mogu and Rancor mechanics have not been combat-simulated again in this update. The generator verifies composition and EP feasibility, not actual combat balance.


### Criminals

Criminal generation strongly favors mixed crews. The scorer rewards role diversity, pairings of disruption pieces (Taggers, Saboteurs) with payoff bruisers (Smashers, Veterans, Torches, Enforcers) and slightly discourages overstacking fragile control pieces. Horde leans toward Gangsters. Elite leans toward Mercenaries, Enforcers and Underworld Executioners. Command Group is unavailable because the faction has no commander unit.


### Security Forces

All four styles are available, including Command Group (Security Marshal). Mixed and Command Group score complementary Guards/Riot Officers, Riot Officers/Suppressors, Technicians with ranged support, and Detention Officers/Enforcer Droids. Fixed turrets are a soft preference: the scorer strongly penalizes multiple turrets and turret-only rosters, but exact locks, EP tolerance, boss settings and count limits remain authoritative. Every Security Forces roster warns about entrenched Overwatch; turret rosters also warn about fixed 90° firing arcs and terrain.
