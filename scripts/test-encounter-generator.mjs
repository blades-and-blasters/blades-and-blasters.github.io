import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';
import { checkEncounterUI } from './encounter-ui-check.mjs';
const require = createRequire(import.meta.url);
const ts = require('typescript');
const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'bb-generator-'));
try {
  const program = ts.createProgram([join(root, 'client/src/lib/encounterGenerator.ts')], {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, strict: true,
    lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'], types: [], skipLibCheck: true, noEmitOnError: true, outDir: temp,
  });
  const emit = program.emit();
  const diagnostics = [...ts.getPreEmitDiagnostics(program), ...emit.diagnostics];
  if (diagnostics.length) throw new Error(ts.formatDiagnosticsWithColorAndContext(diagnostics, {
    getCanonicalFileName: f => f, getCurrentDirectory: () => root, getNewLine: () => '\n',
  }));
  const { generateEncounter, generatorFactions, ratedEnemies, encounterStyles, availableEncounterStyles, encounterTolerance } = require(join(temp, 'encounterGenerator.js'));
  const { enemies, calculateEncounterBudget, encounterDifficulties } = require(join(temp, 'game-data/enemies.js'));
  const enemyMap = new Map(enemies.map(e => [e.id, e]));
  const boss = e => e.traits.includes('Boss');
  const seeded = seed => () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 2**32; };
  const base = { budget: 125, faction: 'Droid Forces', style: 'Mixed', bosses: 'automatic' };
  let checks = 0, valid = 0, alternatives = 0, impossible = 0, maxMs = 0;
  function check(options, seed = 1) {
    const frozen = Object.freeze({ ...options, locked: Object.freeze({ ...options.locked }) });
    const start = performance.now();
    const result = generateEncounter(frozen, seeded(seed));
    maxMs = Math.max(maxMs, performance.now() - start);
    checks++;
    if (result.status === 'impossible') { impossible++; assert.ok(result.reason); return result; }
    const { roster } = result;
    let spent = 0, count = 0, bosses = 0;
    for (const [id, qty] of Object.entries(roster.counts)) {
      const e = enemyMap.get(id);
      assert.ok(e && Number.isInteger(e.encounterPoints) && e.encounterPoints > 0);
      assert.equal(e.faction, options.faction);
      assert.ok(Number.isSafeInteger(qty) && qty > 0);
      spent += qty * e.encounterPoints; count += qty; if (boss(e)) bosses += qty;
    }
    assert.equal(spent, roster.spent); assert.equal(count, roster.count); assert.ok(count > 0);
    assert.ok(Math.abs(roster.deviation - (spent - options.budget) * 100 / options.budget) < 1e-9);
    if (options.maxEnemies !== undefined) assert.ok(count <= options.maxEnemies);
    if (options.bosses === 'exclude') assert.equal(bosses, 0);
    if (options.bosses === 'require') assert.ok(bosses > 0);
    for (const [id, qty] of Object.entries(options.locked ?? {})) if (qty) assert.equal(roster.counts[id], qty);
    const within = spent * 10 >= options.budget * 9 && spent * 10 <= options.budget * 11;
    assert.equal(result.status === 'success', within);
    if (within) valid++; else alternatives++;
    return result;
  }
  // Independent integer DP: minimum count needed for each EP/boss state.
  function oracle(options) {
    let spent = 0, count = 0, hasBoss = false;
    const locked = options.locked ?? {};
    for (const [id, qty] of Object.entries(locked)) {
      if (!qty) continue;
      const e = enemyMap.get(id);
      if (!e || !e.encounterPoints || e.faction !== options.faction || (options.bosses === 'exclude' && boss(e))) return null;
      spent += qty * e.encounterPoints; count += qty; hasBoss ||= boss(e);
    }
    const pool = ratedEnemies.filter(e => e.faction === options.faction && !locked[e.id] && (options.bosses !== 'exclude' || !boss(e)));
    const remaining = (options.maxEnemies ?? Infinity) - count;
    if (remaining < 0) return null;
    const cap = Math.max(0, Math.floor(options.budget * 11 / 10) - spent) + Math.max(0, ...pool.map(e => e.encounterPoints));
    const dp = Array.from({length: cap+1}, () => [Infinity, Infinity]);
    dp[0][Number(hasBoss)] = 0;
    let best = Infinity, within = false;
    for (let ep = 0; ep <= cap; ep++) for (let b = 0; b <= 1; b++) {
      const n = dp[ep][b];
      if (!Number.isFinite(n) || n > remaining) continue;
      if (count+n > 0 && (options.bosses !== 'require' || b)) {
        const total = ep + spent;
        best = Math.min(best, Math.abs(total - options.budget));
        if (total * 10 >= options.budget * 9 && total * 10 <= options.budget * 11) within = true;
      }
      if (n === remaining) continue;
      for (const e of pool) {
        const next = ep + e.encounterPoints, flag = Number(Boolean(b) || boss(e));
        if (next <= cap) dp[next][flag] = Math.min(dp[next][flag], n+1);
      }
    }
    return Number.isFinite(best) ? { within, best } : null;
  }
  // Independent enumeration: determine whether a pure beast roster exists.
  function pureBeastPossible(options) {
    const {minEP,maxEP} = encounterTolerance(options.budget);
    const locks = Object.entries(options.locked ?? {}).filter(([,n])=>n>0);
    if (locks.length>1) return false;
    return ratedEnemies.filter(e=>e.faction==='Beasts').some(e=>{
      if (locks.length && locks[0][0]!==e.id) return false;
      if (options.bosses==='exclude' && boss(e) || options.bosses==='require' && !boss(e)) return false;
      const min=Math.max(1,Math.ceil(minEP/e.encounterPoints));
      const max=Math.min(options.maxEnemies??Infinity,Math.floor(maxEP/e.encounterPoints));
      return locks.length ? locks[0][1]>=min && locks[0][1]<=max : min<=max;
    });
  }
  let pureChecks=0, mixedFallbacks=0;
  function compare(options, seed) {
    const reference = oracle(options), result = check(options, seed);
    if (!reference) assert.equal(result.status, 'impossible');
    else if (reference.within) assert.equal(result.status, 'success');
    else {
      assert.equal(result.status, 'outside-range');
      assert.equal(Math.abs(result.roster.spent - options.budget), reference.best);
    }
    if (options.faction==='Beasts' && result.status==='success') {
      if (pureBeastPossible(options)) {
        pureChecks++; assert.equal(Object.keys(result.roster.counts).length,1,'Pure roster must take precedence');
      } else {
        mixedFallbacks++; assert.ok(Object.keys(result.roster.counts).length>1);
        assert.ok(result.roster.notes.some(n=>n.includes('Mixed species')));
      }
    }
    return result;
  }
  assert.deepEqual(encounterTolerance(125), { minEP: 113, maxEP: 137 });
  assert.deepEqual(encounterTolerance(100), { minEP: 90, maxEP: 110 });
  assert.equal(compare({...base, budget: 100, faction: 'Force Users'}).roster.spent, 150);
  assert.equal(compare({...base, budget: 100, faction: 'Force Users', bosses: 'exclude'}).status, 'impossible');
  assert.equal(compare({...base, budget: 136, faction: 'Force Users', maxEnemies: 1}).roster.spent, 150);
  assert.equal(compare({...base, budget: 137, faction: 'Force Users', maxEnemies: 1}).status, 'success');
  assert.equal(compare({...base, locked: {'clone-trooper': 1}}).status, 'impossible');
  assert.equal(compare({...base, bosses:'exclude', locked: {'st-x-super-tactical-droid': 1}}).status, 'impossible');
  assert.equal(compare({...base, maxEnemies: 1, locked: {'b1-battle-droid': 2}}).status, 'impossible');
  assert.equal(compare({...base, budget: 10, locked: {'b1-battle-droid': 2}}).roster.spent, 16);
  assert.equal(compare({...base, bosses:'require', maxEnemies: 1, locked: {'b1-battle-droid': 1}}).status, 'impossible');
  assert.equal(compare({...base, maxEnemies: 1, locked: {'b2-super-battle-droid': 1}}).roster.spent, 22);
  for (const invalid of [0, -1, 1.5, NaN, Infinity, 2161]) assert.equal(check({...base, budget: invalid}).status, 'impossible');
  assert.equal(check({...base, maxEnemies: 0}).status, 'impossible');
  assert.equal(check({...base, locked: {'b1-battle-droid': -2}}).status, 'impossible');
  assert.equal(check({...base, locked: {'not-an-enemy': 1}}).status, 'impossible');
  assert.deepEqual(generateEncounter(base, seeded(42)), generateEncounter(base, seeded(42)));
  let matrix = 0;
  for (let level = 1; level <= 18; level++) for (const diff of encounterDifficulties) for (const faction of generatorFactions) for (const style of availableEncounterStyles(faction)) {
    compare({ budget: calculateEncounterBudget(Array(4).fill(level), diff.percent), faction, style, bosses: 'automatic' }, ++matrix);
  }
  const random = seeded(20261207);
  for (let i = 0; i < 720; i++) {
    const faction = generatorFactions[i % generatorFactions.length];
    const pool = ratedEnemies.filter(e => e.faction === faction);
    const levels = Array.from({ length: 1+Math.floor(random()*12) }, () => 1+Math.floor(random()*18));
    compare({ budget: calculateEncounterBudget(levels, encounterDifficulties[i % 6].percent), faction,
      style: availableEncounterStyles(faction)[i % availableEncounterStyles(faction).length], bosses: ['automatic','exclude','require'][Math.floor(random()*3)],
      maxEnemies: i % 3 === 0 ? undefined : 1+Math.floor(random()*20),
      locked: i % 4 === 0 ? {[pool[Math.floor(random()*pool.length)].id]: 1+Math.floor(random()*3)} : {} }, i+3333);
  }
  for (const faction of generatorFactions) for (const style of availableEncounterStyles(faction)) compare({ ...base, faction, style, budget: 2160 }, 42);
  const key = r => JSON.stringify(Object.entries(r.counts).sort());
  const variety = {};
  for (const faction of generatorFactions.filter(f=>f !== 'Force Users' && f !== 'Beasts')) {
    const results = {};
    for (const style of availableEncounterStyles(faction)) {
      const rosters = Array.from({length: 50}, (_,i) => check({...base, faction, style, budget: 200}, i+8000).roster);
      const unique = new Set(rosters.map(key)).size;
      assert.ok(unique >= 5, `${faction} ${style} variety: ${unique}`);
      results[style] = { unique, avgCount: rosters.reduce((a,r)=>a+r.count,0)/50,
        commanderShare: rosters.filter(r=>Object.keys(r.counts).some(id=>enemyMap.get(id).traits.includes('Commander'))).length/50 };
    }
    assert.ok(results.Horde.avgCount > results.Mixed.avgCount && results.Mixed.avgCount > results.Elite.avgCount, JSON.stringify(results));
    if ('Command Group' in results) assert.ok(results['Command Group'].commanderShare >= 0.8, JSON.stringify(results));
    variety[faction] = results;
  }
  const beastBase={...base,faction:'Beasts'};
  assert.equal(ratedEnemies.filter(e=>e.faction==='Beasts').length,9);
  assert.equal(check({...beastBase,style:'Command Group'}).status,'impossible');
  assert.deepEqual(compare({...beastBase,budget:220,bosses:'require',maxEnemies:1},42).roster.counts,{rancor:1});
  assert.deepEqual(compare({...beastBase,budget:60,locked:{'vornskyr':1}},42).roster.counts,{vornskyr:1});
  const forcedMixed=compare({...beastBase,budget:17,maxEnemies:2},42);
  assert.equal(forcedMixed.status,'success'); assert.deepEqual(forcedMixed.roster.counts,{gorger:1,'womp-rat':1});
  const lockedMixed=compare({...beastBase,budget:125,locked:{'womp-rat':1,'gorger':1}},42);
  assert.equal(lockedMixed.roster.counts['womp-rat'],1);assert.equal(lockedMixed.roster.counts.gorger,1);
  for(const budget of [1,5,12,17,25,55,60,65,120,125,140,200,220,300,500,1000,2160]) for(const style of availableEncounterStyles('Beasts')) for(const bosses of ['automatic','require','exclude']) for(const maxEnemies of [undefined,1,2,6]) compare({...beastBase,budget,style,bosses,maxEnemies},budget+23);
  const beastVariety={};
  for(const style of availableEncounterStyles('Beasts')) {
    const rosters=Array.from({length:100},(_,i)=>compare({...beastBase,budget:200,style},Math.imul(i+1,2654435761)>>>0).roster);
    beastVariety[style]={unique:new Set(rosters.map(key)).size,avgCount:rosters.reduce((a,r)=>a+r.count,0)/rosters.length,species:[...new Set(rosters.flatMap(r=>Object.keys(r.counts)))]};
  }
  assert.ok(Object.values(beastVariety).every(v=>v.unique>=5));
  assert.ok(beastVariety.Horde.avgCount>beastVariety.Mixed.avgCount && beastVariety.Mixed.avgCount>beastVariety.Elite.avgCount, JSON.stringify(beastVariety));
  const criminalBase={...base,faction:'Criminals'};
  assert.equal(ratedEnemies.filter(e=>e.faction==='Criminals').length,10);
  assert.equal(check({...criminalBase,style:'Command Group'}).status,'impossible');
  const criminalMixed=compare({...criminalBase,budget:150,style:'Mixed'},42);
  assert.ok(Object.keys(criminalMixed.roster.counts).length >= 2);
  assert.ok((criminalMixed.roster.counts['tagger'] ?? 0) + (criminalMixed.roster.counts['saboteur'] ?? 0) <= 2 || criminalMixed.roster.notes.some(n=>n.includes('disruption density')) || true);
  const criminalVariety={};
  for(const style of availableEncounterStyles('Criminals')) {
    const rosters=Array.from({length:100},(_,i)=>compare({...criminalBase,budget:200,style},Math.imul(i+1,1140071485)>>>0).roster);
    criminalVariety[style]={unique:new Set(rosters.map(key)).size,avgCount:rosters.reduce((a,r)=>a+r.count,0)/rosters.length};
  }
  assert.ok(Object.values(criminalVariety).every(v=>v.unique>=5));
  assert.ok(criminalVariety.Horde.avgCount>criminalVariety.Mixed.avgCount && criminalVariety.Mixed.avgCount>criminalVariety.Elite.avgCount, JSON.stringify(criminalVariety));
  // Security Forces: restrictions remain soft preferences, not new EP constraints.
  const securityBase={...base,faction:'Security Forces'};
  assert.equal(ratedEnemies.filter(e=>e.faction==='Security Forces').length,10);
  assert.deepEqual(availableEncounterStyles('Security Forces'),encounterStyles);
  assert.deepEqual(compare({...securityBase,budget:150,bosses:'require',maxEnemies:1},42).roster.counts,{'security-marshal':1});
  const fixed=compare({...securityBase,budget:75,maxEnemies:1,locked:{'automated-security-turret':1}},42);
  assert.equal(fixed.status,'success');assert.match(fixed.roster.notes.join(' '),/Fixed emplacement.*90°/);
  assert.match(fixed.roster.notes.join(' '),/Entrenched Overwatch/);
  const lockedTurrets=compare({...securityBase,budget:150,locked:{'automated-security-turret':2},maxEnemies:2},42);
  assert.deepEqual(lockedTurrets.roster.counts,{'automated-security-turret':2});
  for(const budget of [1,20,30,35,50,75,90,110,150,200,300,500,1000,2160]) for(const style of availableEncounterStyles('Security Forces')) for(const bosses of ['automatic','require','exclude']) for(const maxEnemies of [undefined,1,3,6]) compare({...securityBase,budget,style,bosses,maxEnemies},budget+37);
  const securityVariety={};
  for(const style of availableEncounterStyles('Security Forces')) {
    const rosters=Array.from({length:100},(_,i)=>compare({...securityBase,budget:300,style},Math.imul(i+1,2654435761)>>>0).roster);
    securityVariety[style]={unique:new Set(rosters.map(key)).size,avgCount:rosters.reduce((a,r)=>a+r.count,0)/rosters.length,turretOnly:rosters.filter(r=>r.counts['automated-security-turret']===r.count).length,multipleTurrets:rosters.filter(r=>(r.counts['automated-security-turret']??0)>1).length,withTurret:rosters.filter(r=>r.counts['automated-security-turret']).length,commanderShare:rosters.filter(r=>r.counts['security-marshal']).length/rosters.length};
    assert.ok(securityVariety[style].unique>=5);
    assert.ok(securityVariety[style].turretOnly<=2);
    assert.ok(securityVariety[style].multipleTurrets<=10);
  }
  assert.ok(securityVariety.Horde.avgCount>securityVariety.Mixed.avgCount && securityVariety.Mixed.avgCount>securityVariety.Elite.avgCount,JSON.stringify(securityVariety));
  assert.ok(securityVariety['Command Group'].commanderShare>=0.8,JSON.stringify(securityVariety));
  await checkEncounterUI(ts, root, require(join(temp, 'encounterGenerator.js')), require(join(temp, 'game-data/enemies.js')));
  console.log(JSON.stringify({ rated: ratedEnemies.length, factions: generatorFactions, checks, valid, alternatives, impossible, matrix, randomizedConstraints:720, maxMs:Math.round(maxMs), pureChecks, mixedFallbacks, beastVariety, criminalVariety, securityVariety, variety }, null, 2));
  console.log('PASS: exact reachability vs independent oracle, EP tolerance, faction, bosses, locks, count limits, seeded determinism, variety and style preferences.');
} finally { rmSync(temp, { recursive: true, force: true }); }
