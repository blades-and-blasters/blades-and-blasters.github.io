import { enemies, calculateEncounterBudget, type Enemy } from "./game-data/enemies";
import { encounterProfile, encounterRole } from "./encounterProfiles";

export const encounterStyles = ["Horde", "Mixed", "Elite", "Command Group"] as const;
export type EncounterStyle = typeof encounterStyles[number];
export function availableEncounterStyles(faction: string): readonly EncounterStyle[] {
  return faction === "Beasts" || faction === "Criminals" ? ["Horde", "Mixed", "Elite"] : encounterStyles;
}
export type BossPreference = "automatic" | "exclude" | "require";
export type EnemyCounts = Record<string, number>;
export interface GenerationOptions {
  budget: number;
  faction: string;
  style: EncounterStyle;
  bosses: BossPreference;
  maxEnemies?: number;
  /** Exact quantities of locked enemy types; these types will not be added to. */
  locked?: Readonly<EnemyCounts>;
}
export interface GeneratedRoster {
  counts: EnemyCounts;
  spent: number;
  count: number;
  deviation: number;
  notes: string[];
}
export type GenerationResult =
  | { status: "success" | "outside-range"; roster: GeneratedRoster; minEP: number; maxEP: number }
  | { status: "impossible"; reason: string; minEP: number; maxEP: number };

export const ratedEnemies = enemies.filter((e): e is Enemy & { encounterPoints: number } =>
  Number.isSafeInteger(e.encounterPoints) && (e.encounterPoints ?? 0) > 0);
export const generatorFactions = Array.from(new Set(ratedEnemies.map(e => e.faction)));
const byId = new Map(ratedEnemies.map(e => [e.id, e]));
const maxBudget = calculateEncounterBudget(Array(12).fill(18), 200);
const isBoss = (e: Enemy) => e.traits.includes("Boss");
const isCommander = (e: Enemy) => e.traits.includes("Commander");

export function encounterTolerance(budget: number) {
  // Integer arithmetic avoids boundary rounding drift (e.g. 1.1 * 100).
  return { minEP: Math.ceil(budget * 9 / 10), maxEP: Math.floor(budget * 11 / 10) };
}

interface Reachable { plain: bigint; boss: bigint }
interface Target { addedCount: number; addedEP: number; boss: boolean }
const has = (bits: bigint, sum: number) => sum >= 0 && ((bits >> BigInt(sum)) & BigInt(1)) !== BigInt(0);

/** Exact reachability by number of added enemies, cost and presence of a Boss.
 * Each bit represents an EP sum; repeated enemies are legal. */
function reachability(pool: typeof ratedEnemies, limit: number, ceiling: number): Reachable[] {
  const mask = (BigInt(1) << BigInt(ceiling + 1)) - BigInt(1);
  const rows: Reachable[] = [{ plain: BigInt(1), boss: BigInt(0) }];
  const shifts = pool.map(e => ({ shift: BigInt(e.encounterPoints), boss: isBoss(e) }));
  for (let n = 1; n <= limit; n++) {
    const prev = rows[n - 1];
    let plain = BigInt(0), boss = BigInt(0);
    for (const e of shifts) {
      if (e.boss) boss |= (prev.plain | prev.boss) << e.shift;
      else { plain |= prev.plain << e.shift; boss |= prev.boss << e.shift; }
    }
    plain &= mask; boss &= mask;
    if (!(plain | boss)) break;
    rows.push({ plain, boss });
  }
  return rows;
}

function weighted<T>(items: readonly T[], weights: readonly number[], rng: () => number): T {
  let draw = rng() * weights.reduce((sum, w) => sum + w, 0);
  for (let i = 0; i < items.length - 1; i++) {
    draw -= weights[i];
    if (draw < 0) return items[i];
  }
  return items[items.length - 1];
}

/** Recover one random composition from an exactly reachable state. */
function sample(target: Target, rows: Reachable[], pool: typeof ratedEnemies, locked: EnemyCounts, options: GenerationOptions, rng: () => number): EnemyCounts {
  const counts = { ...locked };
  let { addedCount: n, addedEP: ep, boss } = target;
  while (n > 0) {
    const candidates: { enemy: typeof ratedEnemies[number]; previousBoss: boolean }[] = [];
    const weights: number[] = [];
    for (const enemy of pool) {
      const remaining = ep - enemy.encounterPoints;
      if (remaining < 0) continue;
      for (const previousBoss of [false, true]) {
        if ((previousBoss || isBoss(enemy)) !== boss || !has(previousBoss ? rows[n - 1].boss : rows[n - 1].plain, remaining)) continue;
        const role = encounterRole(enemy);
        const copies = counts[enemy.id] ?? 0;
        let weight = 1;
        if (options.style === "Horde" && role === "infantry") weight *= 2.5;
        if (options.style === "Elite" && role === "elite") weight *= 1.7;
        if (options.style === "Command Group" && isCommander(enemy) && !copies) weight *= 2;
        if (role !== "infantry" || options.style !== "Horde") weight /= 1 + 0.3 * copies;
        if (isCommander(enemy) && copies) weight *= 0.25;
        candidates.push({ enemy, previousBoss }); weights.push(weight);
      }
    }
    const choice = weighted(candidates, weights, rng);
    counts[choice.enemy.id] = (counts[choice.enemy.id] ?? 0) + 1;
    ep -= choice.enemy.encounterPoints; boss = choice.previousBoss; n--;
  }
  return counts;
}

function describe(counts: EnemyCounts, options: GenerationOptions): GeneratedRoster {
  let spent = 0, count = 0, leaders = 0, bosses = 0;
  for (const [id, qty] of Object.entries(counts)) {
    const enemy = byId.get(id)!;
    spent += qty * enemy.encounterPoints; count += qty;
    if (isCommander(enemy)) leaders += qty;
    if (isBoss(enemy)) bosses += qty;
  }
  const notes: string[] = [];
  if (options.faction === "Beasts" && Object.keys(counts).length > 1) notes.push("Mixed species: no single-species roster fits the requested range and constraints. Review whether these beasts would plausibly share an encounter; locked quantities are preserved.");
  if (options.faction === "Criminals") {
    const taggers = counts["tagger"] ?? 0, saboteurs = counts["saboteur"] ?? 0;
    if (taggers + saboteurs >= 3) notes.push("High disruption density: multiple Taggers or Saboteurs can create unusual action-economy pressure.");
  }
  if (options.faction === "Security Forces") {
    notes.push("Entrenched Overwatch: stationary defenders can be considerably more dangerous; review cover, approaches and objectives.");
    if (counts["automated-security-turret"]) notes.push("Fixed emplacement: establish each turret’s 90° firing arc. Review cover, alternate routes and overlapping fields of fire.");
  }
  if (leaders && count - leaders < leaders * encounterProfile(options.faction).commandSupport) notes.push("Commanders have limited subordinate support; review their tactics.");
  if (leaders > 1) notes.push("Multiple commanders: review overlapping command abilities and enemy coordination.");
  if (bosses > 1) notes.push("Multiple Boss enemies: review the combined threat and action economy.");
  if (options.style === "Command Group" && !leaders) notes.push("No commander in this roster. Command Group is a preference, not a requirement.");
  if (counts["rebel-specforce-operative"]) notes.push("Choose one specialization for each SpecForce Operative; the roster only specifies quantities.");
  if (counts["st-x-super-tactical-droid"]) notes.push("The ST-X's EP includes its Emergency Reinforcements; its starting retinue is counted separately.");
  if (count >= 10) notes.push("Large formation: review action economy and the time needed to run the encounter.");
  return { counts, spent, count, deviation: (spent - options.budget) / options.budget * 100, notes };
}

function score(roster: GeneratedRoster, options: GenerationOptions, sizeMin: number, sizeMax: number): number {
  const profile = encounterProfile(options.faction);
  const position = sizeMax === sizeMin ? 0.5 : (roster.count - sizeMin) / (sizeMax - sizeMin);
  const desired = options.style === "Horde" ? 0.9 : options.style === "Elite" ? 0.08 : profile.mixedSize;
  let result = -9 * Math.abs(position - desired) - Math.abs(roster.deviation) * 0.04;
  if (options.faction === "Beasts") {
    // Same-species packs are natural; military role diversity is not desirable.
    const bosses = Object.entries(roster.counts).reduce((n, [id, qty]) => n + (isBoss(byId.get(id)!) ? qty : 0), 0);
    return result - 12 * (Object.keys(roster.counts).length - 1) - 3 * Math.max(0, bosses - 1);
  }
  let infantry = 0, leaders = 0, bosses = 0, elites = 0, vehicles = 0;
  const roles = new Set<string>();
  for (const [id, qty] of Object.entries(roster.counts)) {
    const e = byId.get(id)!;
    const role = encounterRole(e); roles.add(role);
    if (role === "infantry") infantry += qty;
    if (role === "elite") elites += qty;
    if (role === "vehicle") vehicles += qty;
    if (isCommander(e)) leaders += qty;
    if (isBoss(e)) bosses += qty;
    if (role !== "infantry") result -= Math.max(0, qty - 2) * 0.25;
  }
  const share = infantry / roster.count;
  if (options.style === "Mixed" || options.style === "Command Group") {
    result += Math.min(roles.size, 4) * 0.8;
    result -= 3 * Math.abs(share - profile.infantryShare);
  }
  if (options.faction === "Criminals") {
    result += Math.min(roles.size, 5) * 1.1;
    const supports = (roster.counts["tagger"] ?? 0) + (roster.counts["saboteur"] ?? 0);
    const heavies = (roster.counts["smasher"] ?? 0) + (roster.counts["veteran"] ?? 0) + (roster.counts["torch"] ?? 0) + (roster.counts["enforcer"] ?? 0);
    const bossesHere = roster.counts["underworld-executioner"] ?? 0;
    if (supports && heavies) result += 2.2;
    if (supports > 2) result -= (supports - 2) * 1.5;
    if ((roster.counts["mercenary"] ?? 0) > 1) result -= (roster.counts["mercenary"] - 1) * 0.8;
    if (bossesHere && roster.count > bossesHere) result += Math.min(2, roster.count - bossesHere) * 0.8;
    if (options.style === "Horde") result += 2.5 * ((roster.counts["gangster"] ?? 0) / roster.count);
    if (options.style === "Elite") result += 1.8 * ((roster.counts["mercenary"] ?? 0) + (roster.counts["underworld-executioner"] ?? 0) + (roster.counts["enforcer"] ?? 0)) / roster.count;
  }
  if (options.faction === "Security Forces") {
    const qty = (id: string) => roster.counts[id] ?? 0;
    const turrets = qty("automated-security-turret");
    // Prefer mobile personnel alongside fixed emplacements, without making terrain assumptions.
    result -= 5 * Math.max(0, turrets - 1);
    if (turrets === roster.count) result -= 7;
    if (options.style === "Mixed" || options.style === "Command Group") {
      if (qty("security-guard") && qty("riot-officer")) result += 1.8;
      if (qty("riot-officer") && qty("suppressor")) result += 1.6;
      if (qty("security-technician") && (qty("security-guard") || qty("suppressor") || turrets || qty("rapid-response-officer") || qty("security-marshal"))) result += 1.8;
      if (qty("detention-officer") && qty("security-enforcer-droid")) result += 1.6;
      if (turrets && roster.count > turrets) result += 0.6;
    }
  }
  if (options.faction === "Galactic Empire" && (options.style === "Mixed" || options.style === "Command Group")) {
    // Imperial infantry benefits from operating alongside vehicles.
    if (vehicles && infantry) result += 2;
    if (vehicles && !infantry) result -= 1;
  }
  if (options.faction === "Rebel Alliance") {
    // Heavy gunners are uncommon in mobile cells; their doctrine says so.
    result -= 0.6 * (roster.counts["rebel-heavy-gunner"] ?? 0);
  }
  if (options.style === "Horde") result += 3 * share;
  if (options.style === "Elite") result += 2 * elites / roster.count;
  if (leaders) {
    const support = roster.count - leaders;
    result += Math.min(1, support / Math.max(1, leaders * profile.commandSupport));
    result -= Math.max(0, leaders * profile.commandSupport - support) * 1.5;
    result -= 2 * Math.max(0, leaders - 1);
  }
  if (options.style === "Command Group") result += leaders ? 6 : -6;
  result -= Math.max(0, bosses - 1) * (options.faction === "Force Users" ? 0.4 : 2);
  return result;
}

/** Generates a roster without changing any caller state. rng may be seeded in tests.
 * Every valid result satisfies the EP band. An outside-range result is the closest
 * feasible EP total under the other constraints and must be explicitly accepted. */
export function generateEncounter(options: GenerationOptions, rng: () => number = Math.random): GenerationResult {
  const { budget, faction, bosses, maxEnemies } = options;
  const { minEP, maxEP } = encounterTolerance(budget);
  const impossible = (reason: string): GenerationResult => ({ status: "impossible", reason, minEP, maxEP });
  if (!Number.isSafeInteger(budget) || budget < 1 || budget > maxBudget) return impossible(`Target EP must be an integer from 1 to ${maxBudget}.`);
  if (!encounterStyles.includes(options.style) || !["automatic", "exclude", "require"].includes(bosses)) return impossible("Invalid composition or Boss preference.");
  if (!generatorFactions.includes(faction)) return impossible("Choose a faction with rated enemies.");
  if (!availableEncounterStyles(faction).includes(options.style)) return impossible(faction === "Beasts" ? "Command Group is not available for Beasts." : faction === "Criminals" ? "Command Group is not available for Criminals." : "That composition is not available for this faction.");
  if (maxEnemies !== undefined && (!Number.isSafeInteger(maxEnemies) || maxEnemies < 1)) return impossible("Maximum enemies must be a positive integer.");
  const locked: EnemyCounts = {};
  let lockedEP = 0, lockedCount = 0, lockedBoss = false;
  for (const [id, qty] of Object.entries(options.locked ?? {})) {
    if (!Number.isSafeInteger(qty) || qty < 0) return impossible("Locked quantities must be nonnegative integers.");
    if (!qty) continue;
    const e = byId.get(id);
    if (!e || e.faction !== faction) return impossible("A locked enemy is unrated or belongs to a different faction. Unlock it or change faction.");
    if (bosses === "exclude" && isBoss(e)) return impossible("A locked Boss conflicts with Exclude bosses.");
    if (!Number.isSafeInteger(lockedEP + qty * e.encounterPoints)) return impossible("Locked EP total is too large.");
    locked[id] = qty; lockedCount += qty; lockedEP += qty * e.encounterPoints; lockedBoss ||= isBoss(e);
  }
  if (maxEnemies !== undefined && lockedCount > maxEnemies) return impossible("Locked enemies exceed the maximum enemy count.");
  const pool = ratedEnemies.filter(e => e.faction === faction && !locked[e.id] && (bosses !== "exclude" || !isBoss(e)));
  if (bosses === "require" && !lockedBoss && !pool.some(isBoss)) return impossible("No eligible Boss is available under these settings.");
  if (!pool.length && !lockedCount) return impossible("No rated enemies match these settings.");
  // For Beasts, prove pure-species feasibility before sampling any mixed roster.
  // A locked type has an exact quantity and must never be silently increased.
  if (faction === "Beasts" && Object.keys(locked).length <= 1) {
    const pure: GeneratedRoster[] = [];
    if (lockedCount) {
      if (lockedEP >= minEP && lockedEP <= maxEP && (bosses !== "require" || lockedBoss)) pure.push(describe(locked, options));
    } else {
      for (const e of pool) {
        if (bosses === "require" && !isBoss(e)) continue;
        const lo = Math.max(1, Math.ceil(minEP / e.encounterPoints));
        const hi = Math.min(maxEnemies ?? Infinity, Math.floor(maxEP / e.encounterPoints));
        for (let n = lo; n <= hi; n++) pure.push(describe({ [e.id]: n }, options));
      }
    }
    if (pure.length) {
      const sizes = pure.map(r => r.count);
      const min = Math.min(...sizes), max = Math.max(...sizes);
      const scores = pure.map(r => score(r, options, min, max));
      const best = Math.max(...scores);
      // Normalize by the number of feasible quantities for each species so
      // cheap species do not dominate merely by having more integer EP matches.
      const bySpecies = new Map<string, number>();
      for (const r of pure) { const id = Object.keys(r.counts)[0]; bySpecies.set(id, (bySpecies.get(id) ?? 0) + 1); }
      const weights = pure.map((r, i) => Math.exp((scores[i] - best) / 1.5) / bySpecies.get(Object.keys(r.counts)[0])!);
      return { status: "success", roster: weighted(pure, weights, rng), minEP, maxEP };
    }
  }
  // A closest feasible total above the target never needs more than one extra
  // maximum-cost enemy beyond the target (or beyond the locked subtotal).
  const biggest = Math.max(0, ...pool.map(e => e.encounterPoints));
  const cheapest = Math.min(...pool.map(e => e.encounterPoints));
  const ceiling = Math.max(0, maxEP - lockedEP, budget - lockedEP) + biggest;
  const limit = Math.min(Math.max(0, (maxEnemies ?? Infinity) - lockedCount), Math.floor(ceiling / cheapest));
  const rows = reachability(pool, limit, ceiling);
  const valid: Target[][] = [];
  let closest: Target[] = [], closestDistance = Infinity;
  for (let n = 0; n < rows.length; n++) {
    if (n + lockedCount === 0) continue;
    const matching: Target[] = [];
    for (const boss of [false, true]) {
      if (bosses === "require" && !lockedBoss && !boss) continue;
      const bits = (boss ? rows[n].boss : rows[n].plain).toString(2);
      for (let i = bits.length - 1; i >= 0; i--) {
        if (bits[i] !== "1") continue;
        const ep = bits.length - 1 - i, total = ep + lockedEP;
        const target = { addedCount: n, addedEP: ep, boss };
        if (total >= minEP && total <= maxEP) matching.push(target);
        const distance = Math.abs(total - budget);
        if (distance < closestDistance) { closest = [target]; closestDistance = distance; }
        else if (distance === closestDistance) closest.push(target);
      }
    }
    if (matching.length) valid.push(matching);
  }
  if (!valid.length && !closest.length) return impossible("No nonempty roster satisfies the boss and enemy-count constraints.");
  const outside = !valid.length;
  const groups = outside ? Array.from(new Set(closest.map(t => t.addedCount))).map(n => closest.filter(t => t.addedCount === n)) : valid;
  const sizeMin = groups[0][0].addedCount + lockedCount;
  const sizeMax = groups[groups.length - 1][0].addedCount + lockedCount;
  const desired = options.style === "Horde" ? 0.9 : options.style === "Elite" ? 0.08 : encounterProfile(faction).mixedSize;
  const groupWeights = groups.map(g => Math.exp(-4 * Math.abs((sizeMin === sizeMax ? 0.5 : (g[0].addedCount + lockedCount - sizeMin) / (sizeMax - sizeMin)) - desired)));
  const candidates = new Map<string, GeneratedRoster>();
  // Bounded sampling: reachability proves feasibility; sampling selects style,
  // not whether the generator succeeds. Keep diversity without optimizing combat.
  for (let i = 0; i < 96; i++) {
    const group = weighted(groups, groupWeights, rng);
    const target = group[Math.floor(rng() * group.length)];
    const counts = sample(target, rows, pool, locked, options, rng);
    const key = JSON.stringify(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
    if (!candidates.has(key)) candidates.set(key, describe(counts, options));
  }
  let rosters = Array.from(candidates.values());
  if (faction === "Beasts") {
    // Within the feasible sampled set, minimize species variety before style.
    // Outside the EP band, preserve the existing closest-total guarantee.
    const fewest = Math.min(...rosters.map(r => Object.keys(r.counts).length));
    rosters = rosters.filter(r => Object.keys(r.counts).length === fewest);
  }
  const scores = rosters.map(r => score(r, options, sizeMin, sizeMax));
  const best = Math.max(...scores);
  const roster = weighted(rosters, scores.map(s => Math.exp((s - best) / 1.5)), rng);
  return { status: outside ? "outside-range" : "success", roster, minEP, maxEP };
}
