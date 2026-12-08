# Encounter generation (v0.3.44)

## Use

On `/encounter-calculator`, set the party size, levels and difficulty as usual. The generator uses the resulting EP budget (not a second budget). Select a rated faction and press **Generate encounter**. Results replace unlocked enemy quantities and remain fully editable with the calculator's existing controls. The original copy/export format is unchanged. A lock fixes the entire current quantity of that enemy type for the next generation; unlock or manually adjust the quantity to change it. Reset clears both the roster and its locks. The generator and catalogue filters are independent until a roster is applied, when the catalogue switches to that faction. No browser storage is added.

- Hard constraints: one faction, positive integer EP, exact locked quantities, Boss preference, optional maximum total enemy count, nonempty roster. Only rated enemies are eligible.
- The target band is `ceil(9 * budget / 10)` through `floor(11 * budget / 10)`, inclusive. Either side of the target is acceptable.
- Composition modes are preferences, not hard constraints. Horde favors more cheaper enemies; Mixed favors complementary roles and faction doctrine; Elite favors fewer expensive enemies; Command Group favors leadership with subordinates. Boss Require means at least one Boss, Exclude means none. Automatic permits either; multiple bosses receive a scoring penalty and a review note, not a prohibition.
- If the other constraints permit a roster but the target band is unreachable, the closest EP alternative is previewed, and is only applied when the GM presses **Use this roster anyway**. If constraints conflict, the generator explains why and leaves the roster unchanged. Changing controls, party budget or roster invalidates stale previews.
- Generated rosters are suggestions, not combat simulations. Large formations, multiple commanders/bosses, weak commander support and certain special enemy preparation requirements receive reminders. No reinforcement or retinue EP is added invisibly. Assign SpecForce specializations before running combat; the generator returns quantities, not stat block variants.

## Implementation

`client/src/lib/encounterGenerator.ts` is a pure, seedable module. It reads canonical enemy IDs, costs, factions and traits from `game-data/enemies.ts`. `encounterProfiles.ts` stores generation-only roles and preferences for the five existing factions (41 rated enemies), with defaults for future factions and enemies. For example, Droid Forces favor larger infantry formations, clones favor coordinated infantry/specialists, Imperial mixed groups favor infantry/vehicle combinations, and Rebels favor mobile specialists. Force Users favor small groups. None of these preferences modifies game rules or encounter EP calculations.

Reachability is exact: two bitsets per possible additional enemy count represent reachable EP totals without/with a Boss. Locked enemy types are removed from the candidate pool and their exact costs/counts carried into every candidate. The algorithm computes the feasible interval and closest feasible alternatives, then samples up to 96 candidate rosters by backtracking only through reachable states. It deduplicates them, scores composition and doctrine, and selects with weighted randomness. Thus a poor random draw cannot produce a false "no matching encounter" result. Exact EP is only a small scoring factor inside the tolerance. The upper bound includes the largest eligible enemy beyond the target band to allow a closest feasible alternative. This supports the current calculator's maximum budget of 2,160 EP (12 level-18 characters at 200%).

`client/src/components/EncounterGenerator.tsx` owns generation controls and feedback. `EncounterCalculatorPage.tsx` continues to own the selected roster, lock selection, budget calculation, manual editing and copy/export. No external dependency was added. The application TypeScript target is now ES2022 (consistent with the existing Vite/Node configuration and modern browser support), for modern collection iteration and BigInt operations.

## Repeatable verification

```
pnpm test             # Existing core suite plus generator/handler tests
pnpm test:encounters  # Generator and handler tests only
pnpm check            # Full application type check (requires installed dependencies)
pnpm build            # Production build
pnpm preview          # Browser smoke test
```

Executed on Node 22 using the available global TypeScript compiler because the package registry was not reachable. Existing strict core compilation/snapshot/EP/equipment/search/reference/planner checks passed. New tests compile the generator in strict mode and compare feasibility and closest fallback against a separate integer-DP oracle, rather than testing the generator against itself.

Final deterministic core test results:

- 3,719 generation calls: 3,211 within-band results, 431 closest alternatives requiring approval, 77 impossible/invalid constraint cases. All passed.
- 2,160 cases across every level, difficulty, faction and mode for four-character parties; 720 randomized mixed-level parties and restriction sets; 20 maximum-budget cases; 800 variation/composition preference samples; remaining targeted edge cases.
- Every returned roster satisfied faction, rated EP, counts, locks and Boss constraints. Every tested feasible band produced a valid result. Every fallback checked by the oracle was the closest feasible EP total.
- All four military factions showed Horde > Mixed > Elite average enemy count at 200 EP. Command Group favored commanders. Seeded reproducibility, repeated generation diversity, and invalid inputs passed.
- Handler wiring was exercised with the real components and generator through a lightweight mocked state/JSX runtime: generate, lock, regenerate, conflicting faction, fallback preview and approval, stale preview invalidation, manual changes, clipboard output and reset. This is not a browser or real React rendering test.
- Existing game-data modules, except the new changelog entry, remain unchanged. No dependencies or lockfile changes.

Full dependency installation, React application type check, Vite production build and browser rendering were not verified here because `registry.npmjs.org` could not be resolved. Combat balance and the qualitative tactical suitability of individual generated encounters were not simulated. Before deployment run the commands above and review generated encounters in a real browser.
