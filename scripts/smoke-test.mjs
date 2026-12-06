import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Use the repository's existing TypeScript dev dependency; no browser or extra package needed.
const require = createRequire(import.meta.url);
const ts = require('typescript');
const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'bb-smoke-'));
const source = join(root, 'client/src/lib');
const snapshot = join(temp, 'gameData.snapshot.ts');
try {
  execFileSync(process.execPath, [join(root, 'scripts/export-game-data.mjs'), snapshot]);
  const options = {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
    strict: true, skipLibCheck: true, noEmitOnError: true,
    lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'], types: [],
  };
  function compile(files, outDir) {
    const program = ts.createProgram(files, { ...options, outDir });
    const emitted = program.emit();
    const diagnostics = [...ts.getPreEmitDiagnostics(program), ...emitted.diagnostics];
    if (diagnostics.length) throw new Error(ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCanonicalFileName: name => name, getCurrentDirectory: () => root, getNewLine: () => '\n',
    }));
  }
  compile([snapshot], join(temp, 'snapshot'));
  const out = join(temp, 'modules');
  compile(['gameData.ts', 'equipmentConfiguration.ts', 'siteSearch.ts', 'operationPlanner.ts', 'operationPlannerPersistence.ts'].map(f => join(source, f)), out);
  const data = require(join(out, 'gameData.js'));
  const flat = require(join(temp, 'snapshot/gameData.snapshot.js'));
  assert.deepEqual(Object.keys(data).sort(), Object.keys(flat).sort());
  for (const key of Object.keys(data)) {
    if (typeof data[key] === 'function') assert.equal(typeof flat[key], 'function');
    else assert.deepEqual(data[key], flat[key], key);
  }
  for (let first = 1; first <= 18; first++) {
    for (let second = 1; second <= 18; second++) {
      for (const difficulty of data.encounterDifficulties) {
        assert.equal(data.calculateEncounterBudget([first, second], difficulty.percent), flat.calculateEncounterBudget([first, second], difficulty.percent));
      }
    }
  }
  assert.equal(data.calculateEncounterBudget([1, 1, 1, 1]), 20);
  assert.equal(data.calculateEncounterBudget([18, 18, 18, 18]), 360);
  for (const [bases, mods, fn] of [
    ['weapons', 'weaponModifications', 'isWeaponModificationCompatible'],
    ['armors', 'armorModifications', 'isArmorModificationCompatible'],
  ]) for (const base of data[bases]) for (const mod of data[mods]) {
    assert.equal(data[fn](base, mod), flat[fn](base, mod));
  }
  const search = require(join(out, 'siteSearch.js'));
  assert.ok(search.searchSite('cover').length);
  assert.equal(new Set(search.searchEntries.map(e => e.id)).size, search.searchEntries.length);
  const planner = require(join(out, 'operationPlanner.js'));
  const op = planner.makeOperation();
  op.name = 'Private operation name';
  op.briefing = 'Public briefing';
  const record = planner.makeRecord('objectives');
  record.notes = 'PRIVATE GM NOTES';
  record.playerText = 'Public objective';
  op.records.objectives.push(record);
  const clock = planner.makeClock();
  op.clocks.push(clock);
  const library = { version: 1, activeId: op.id, operations: [op] };
  assert.equal(planner.parseLibrary(JSON.parse(JSON.stringify(library))).activeId, op.id);
  assert.throws(() => planner.parseLibrary({ version: 2, operations: [] }));
  assert.ok(planner.playerExport(op).includes(record.playerText));
  assert.ok(!planner.playerExport(op).includes(record.notes));
  assert.ok(planner.gmExport(op).includes(record.notes));
  const effect = { id: 'test', clockId: clock.id, action: 'adjust', delta: 99, label: 'Test' };
  assert.equal(planner.applyEffect(clock, effect).progress, clock.segments);
  const persistence = require(join(out, 'operationPlannerPersistence.js'));
  assert.equal(persistence.CLOCK_PANEL_KEY, 'bb.operation-planner.clock-panel');
  assert.equal(planner.STORAGE_KEY, 'bb.operation-planner.v1');
  assert.equal(persistence.filename('Operation: Test!'), 'Operation-Test');
  console.log('PASS: strict core TypeScript compilation, snapshot parity, EP, equipment, search, planner import/export, clock and persistence smoke checks.');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
