import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Lightweight handler-wiring check. This is intentionally not a browser or a
// replacement for React rendering/type checking. Real generator logic and the
// actual components are executed, with state hooks and JSX represented locally.
export async function checkEncounterUI(ts, root, generator, data) {
  const instances = new Map();
  let current;
  let clipboard = '';
  const react = {
    useState(initial) {
      const state = current;
      const index = state.cursor++;
      if (!(index in state.values)) state.values[index] = typeof initial === 'function' ? initial() : initial;
      return [state.values[index], next => { state.values[index] = typeof next === 'function' ? next(state.values[index]) : next; }];
    },
  };
  const jsx = (type, props) => ({ type, props: props ?? {} });
  const runtime = { jsx, jsxs: jsx, Fragment: Symbol('Fragment') };
  const imports = {
    react, 'react/jsx-runtime': runtime, 'lucide-react': new Proxy({}, { get: (_, name) => String(name) }),
    wouter: { Link: 'Link' }, '@/lib/encounterGenerator': generator, '@/lib/gameData': data,
  };
  function load(path) {
    const source = readFileSync(join(root, path), 'utf8');
    const result = ts.transpileModule(source, { fileName: path, reportDiagnostics: true,
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, strict: true } });
    assert.equal(result.diagnostics.filter(d => d.category === ts.DiagnosticCategory.Error).length, 0);
    const module = { exports: {} };
    new Function('require', 'module', 'exports', 'navigator', result.outputText)(id => {
      assert.ok(id in imports, `Unexpected import: ${id}`); return imports[id];
    }, module, module.exports, { clipboard: { writeText: async text => { clipboard = text; } } });
    return module.exports.default;
  }
  const Generator = load('client/src/components/EncounterGenerator.tsx');
  imports['@/components/EncounterGenerator'] = { default: Generator };
  const Page = load('client/src/pages/EncounterCalculatorPage.tsx');
  function render(Component, props) {
    if (!instances.has(Component)) instances.set(Component, { cursor: 0, values: [] });
    current = instances.get(Component); current.cursor = 0;
    return Component(props);
  }
  function nodes(tree) {
    if (Array.isArray(tree)) return tree.flatMap(nodes);
    if (tree && typeof tree === 'object') return [tree, ...nodes(tree.props?.children)];
    return [];
  }
  function text(tree) {
    if (Array.isArray(tree)) return tree.map(text).join('');
    if (typeof tree === 'string' || typeof tree === 'number') return String(tree);
    if (tree && typeof tree === 'object') return text(tree.props?.children);
    return '';
  }
  function one(tree, predicate) {
    const match = nodes(tree).find(predicate); assert.ok(match, 'Expected UI element not found'); return match;
  }
  function button(tree, label) { return one(tree, n => n.type === 'button' && text(n) === label); }
  function field(tree, label, kind='select') {
    const wrapper = one(tree, n => n.type === 'label' && text(n).startsWith(label));
    return one(wrapper, n => n.type === kind);
  }
  function event(value, checked) { return { target: { value, checked } }; }
  function aria(tree, label) { return one(tree, n => n.props['aria-label'] === label); }
  let page, generatorTree, props;
  function refresh() {
    page = render(Page);
    props = one(page, n => n.type === Generator).props;
    generatorTree = render(Generator, props);
  }
  function change(tree, label, value, kind) { field(tree, label, kind).props.onChange(event(value)); refresh(); }
  function click(label) { button(generatorTree, label).props.onClick(); refresh(); }
  refresh();
  assert.equal(props.budget, 125);
  change(generatorTree, 'Faction', 'Clones');
  change(generatorTree, 'Maximum enemies', '6', 'input');
  click('Generate encounter');
  assert.ok(Object.keys(props.counts).length);
  assert.ok(Object.values(props.counts).reduce((a,b)=>a+b,0) <= 6);
  assert.ok(Object.keys(props.counts).every(id => data.enemies.find(e => e.id === id).faction === 'Clones'));
  assert.match(text(generatorTree), /Within the requested range/);
  const [lockedId, qty] = Object.entries(props.counts)[0];
  const name = data.enemies.find(e=>e.id===lockedId).name;
  aria(page, `Lock ${name} quantity for generation`).props.onChange(event('',true)); refresh();
  click('Generate encounter');
  assert.equal(props.counts[lockedId],qty);
  assert.ok(props.lockedIds.includes(lockedId));
  // Conflict must preserve the actual selected roster.
  change(generatorTree, 'Faction', 'Force Users');
  let before = {...props.counts};
  click('Generate encounter');
  assert.deepEqual(props.counts,before);
  assert.match(text(generatorTree), /different faction/);
  aria(page, `Lock ${name} quantity for generation`).props.onChange(event('',false)); refresh();
  change(page,'Party size','1');
  assert.equal(props.budget,25);
  click('Generate encounter');
  assert.deepEqual(props.counts,before);
  assert.match(text(generatorTree),/Closest feasible alternative: 150 EP/);
  // Changing settings invalidates a stale preview.
  change(page,'Party level','6');
  assert.ok(!nodes(generatorTree).some(n=>n.type==='button' && text(n)==='Use this roster anyway'));
  click('Generate encounter');
  click('Use this roster anyway');
  assert.deepEqual(props.counts,{'jedi-knight-enemy':1});
  assert.equal(field(page,'Faction').props.value,'Force Users');
  await button(page,'Copy encounter').props.onClick();
  assert.match(clipboard,/1 × Jedi Knight — 150 EP/);
  aria(page,'Add Jedi Knight').props.onClick(); refresh();
  assert.equal(props.counts['jedi-knight-enemy'],2);
  aria(page,'Lock Jedi Knight quantity for generation').props.onChange(event('',true)); refresh();
  button(page,'Reset roster').props.onClick(); refresh();
  assert.deepEqual(props.counts,{}); assert.deepEqual(props.lockedIds,[]);
  change(generatorTree,'Faction','Clones');
  change(generatorTree,'Composition','Command Group');
  change(generatorTree,'Faction','Beasts');
  assert.equal(field(generatorTree,'Composition').props.value,'Mixed');
  assert.ok(!nodes(field(generatorTree,'Composition')).some(n=>n.type==='option' && text(n)==='Command Group'));
  assert.match(text(generatorTree),/prefer a single species/);
  click('Generate encounter');
  assert.equal(Object.keys(props.counts).length,1);
  assert.equal(data.enemies.find(e=>e.id===Object.keys(props.counts)[0]).faction,'Beasts');
  change(generatorTree,'Faction','Security Forces');
  assert.ok(nodes(field(generatorTree,'Composition')).some(n=>n.type==='option' && text(n)==='Command Group'));
  assert.match(text(generatorTree),/excessive turret stacking is discouraged/);
  change(page,'Party level','8');
  click('Generate encounter');
  assert.ok(Object.keys(props.counts).every(id=>data.enemies.find(e=>e.id===id).faction==='Security Forces'));
  assert.match(text(generatorTree),/Entrenched Overwatch/);
  console.log('PASS: UI handler wiring (generate, lock, conflict, alternative preview/accept, stale preview, manual editing, copy, reset). No real browser rendering.');
}
