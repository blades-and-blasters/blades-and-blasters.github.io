import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
// Execute the actual page with lightweight hook/JSX mocks. Not a browser render.
export async function checkWorkshopUI(ts,root,data,core,persistence){
  const values=[];let cursor=0,effects=[];const store=new Map();
  const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
  const react={useState(initial){const i=cursor++;if(!(i in values))values[i]=typeof initial==='function'?initial():initial;return [values[i],v=>{values[i]=typeof v==='function'?v(values[i]):v;}];},useRef(initial){const i=cursor++;if(!(i in values))values[i]={current:initial};return values[i];},useEffect(cb){effects.push(cb);}};
  const jsx=(type,props)=>({type,props:props??{}});
  const imports={'react':react,'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:Symbol('fragment')},'wouter':{Link:'Link'},'@/lib/gameData':data,'@/lib/characterWorkshop':core,'@/lib/characterWorkshopPersistence':persistence,'@/components/InlineRuleText':{InlineRuleText:'InlineRuleText'},'@/components/SitePrimitives':{PageHeader:'PageHeader'},'./character-workshop.css':{}};
  const file='client/src/pages/CharacterWorkshopPage.tsx';const transpiled=ts.transpileModule(readFileSync(join(root,file),'utf8'),{fileName:file,reportDiagnostics:true,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,strict:true}});assert.equal(transpiled.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);
  const module={exports:{}};new Function('require','module','exports','window','navigator',transpiled.outputText)(id=>{assert.ok(id in imports,id);return imports[id];},module,module.exports,{localStorage:storage,confirm:()=>true},{clipboard:{writeText:async()=>{}}});
  const Page=module.exports.default;
  const nodes=t=>Array.isArray(t)?t.flatMap(nodes):t&&typeof t==='object'?[t,...nodes(t.props?.children)]:[];
  const text=t=>Array.isArray(t)?t.map(text).join(''):typeof t==='string'||typeof t==='number'?String(t):t&&typeof t==='object'?text(t.props?.children):'';
  let tree;const render=()=>{cursor=0;effects=[];tree=Page();effects.forEach(f=>f());};
  const find=fn=>{const n=nodes(tree).find(fn);assert.ok(n,'Expected control missing');return n;};
  const click=label=>{find(n=>n.type==='button'&&text(n)===label).props.onClick();render();};
  const field=label=>find(n=>n.props.label===label&&typeof n.props.onChange==='function');
  const set=(label,value)=>{field(label).props.onChange(value);render();};
  const library=()=>persistence.parseLibrary(JSON.parse(store.get(persistence.STORAGE_KEY)));
  render();assert.equal(library().builds.length,1);set('Level',13);set('Class','bounty-hunter');set('Subclass','powertech');assert.equal(library().builds[0].level,13);
  click('Duplicate');assert.equal(library().builds.length,2);assert.equal(library().builds[1].subclassId,'powertech');
  click('Abilities');assert.ok(nodes(tree).some(n=>typeof n.props.title==='string'&&n.props.title.startsWith('Companion Droids')));
  click('Skills & talents');click('Equipment');click('Features & notes');click('Compare & export');set('Compare against',library().builds[0].id);assert.ok(nodes(tree).some(n=>n.type==='table'));
  const input=find(n=>n.type==='input'&&n.props.type==='file');input.props.onChange({target:{files:[{size:20,text:async()=>'{bad json'}],value:'x'}});await Promise.resolve();await Promise.resolve();render();assert.equal(library().builds.length,2);
  input.props.onChange({target:{files:[{size:100,text:async()=>JSON.stringify(library())}],value:'x'}});await Promise.resolve();await Promise.resolve();render();assert.equal(library().builds.length,4);
  click('Delete');assert.equal(library().builds.length,3);click('New build');assert.equal(library().builds.length,4);click('Basics');assert.equal(field('Level').props.value,1);
  console.log('PASS: Workshop mocked page handlers — edits, duplicate, tabs, comparison, invalid/valid import, delete, new build and autosave.');
}
