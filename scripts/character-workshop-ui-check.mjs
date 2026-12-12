import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
// Execute the actual page with lightweight hook/JSX mocks. Not a browser render.
export async function checkWorkshopUI(ts,root,data,core,persistence){
  const values=[];let cursor=0,effects=[],search="";const store=new Map();
  const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
  const react={useState(initial){const i=cursor++;if(!(i in values))values[i]=typeof initial==='function'?initial():initial;return [values[i],v=>{values[i]=typeof v==='function'?v(values[i]):v;}];},useRef(initial){const i=cursor++;if(!(i in values))values[i]={current:initial};return values[i];},useEffect(cb){effects.push(cb);}};
  const jsx=(type,props)=>({type,props:props??{}});
  const imports={'react':react,'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:Symbol('fragment')},'wouter':{Link:'Link',useSearch:()=>search},'@/lib/gameData':data,'@/lib/characterWorkshop':core,'@/lib/characterWorkshopPersistence':persistence,'@/components/InlineRuleText':{InlineRuleText:'InlineRuleText'},'@/components/SitePrimitives':{PageHeader:'PageHeader'},'./character-workshop.css':{}};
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
  click('Skills & talents');
  const treeButtons=()=>nodes(tree).filter(n=>n.type==='button'&&typeof n.props['aria-pressed']==='boolean'&&String(n.props.className).includes('cw-choice'));
  const expectedTree=id=>data.talentTrees.find(t=>t.id===id).tiers.flatMap(t=>t.options);
  const checkTree=id=>{assert.equal(treeButtons().length,expectedTree(id).length);for(const o of expectedTree(id))assert.ok(treeButtons().some(n=>text(n).includes(o.description)));assert.ok(!nodes(tree).some(n=>n.props.label==='Tree'));};
  checkTree('powertech');
  click('Basics');set('Class','agent');set('Subclass','sniper');click('Skills & talents');checkTree('sniper');treeButtons()[0].props.onClick();render();assert.ok(treeButtons()[0].props['aria-pressed']);
  click('Basics');set('Subclass','operative');click('Skills & talents');checkTree('operative');assert.ok(treeButtons().every(n=>!n.props['aria-pressed']));
  click('Basics');set('Subclass','sniper');click('Skills & talents');checkTree('sniper');assert.ok(treeButtons()[0].props['aria-pressed']);
  click('Basics');set('Level',2);click('Skills & talents');checkTree('sniper');assert.ok(treeButtons().every(n=>n.props.disabled));
  click('Basics');set('Level',13);set('Subclass','');click('Skills & talents');assert.equal(treeButtons().length,0);assert.match(text(tree),/Choose a subclass in Basics/);
  click('Basics');set('Class','bounty-hunter');set('Subclass','powertech');click('Skills & talents');checkTree('powertech');click('Equipment');click('Features & notes');click('Compare & export');set('Compare against',library().builds[0].id);assert.ok(nodes(tree).some(n=>n.type==='table'));
  const input=find(n=>n.type==='input'&&n.props.type==='file');input.props.onChange({target:{files:[{size:20,text:async()=>'{bad json'}],value:'x'}});await Promise.resolve();await Promise.resolve();render();assert.equal(library().builds.length,2);
  input.props.onChange({target:{files:[{size:100,text:async()=>JSON.stringify(library())}],value:'x'}});await Promise.resolve();await Promise.resolve();render();assert.equal(library().builds.length,4);
  click('Delete');assert.equal(library().builds.length,3);click('New build');assert.equal(library().builds.length,4);click('Basics');assert.equal(field('Level').props.value,1);
  const before=JSON.parse(JSON.stringify(library().builds));
  // Exercise the actual shared class/subclass navigation component, not a hardcoded URL.
  let location='';
  const classFile='client/src/components/ClassWorkspace.tsx';
  const classCode=ts.transpileModule(readFileSync(join(root,classFile),'utf8'),{fileName:classFile,reportDiagnostics:true,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,strict:true}});
  assert.equal(classCode.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);
  const classModule={exports:{}};
  const classImports={...imports,'wouter':{Link:'Link',useSearch:()=>search,useLocation:()=>[location]},'./TalentTreePanel':{TalentTreePanel:'TalentTreePanel',talentTreeIntro:''}};
  new Function('require','module','exports',classCode.outputText)(id=>{assert.ok(id in classImports,id);return classImports[id];},classModule,classModule.exports);
  const classLink=(c,sub)=>{location=`/classes/${c.id}${sub?`/${sub.id}`:''}`;search='';const wrapper=classModule.exports.default({children:null});const workspace=wrapper.type(wrapper.props);const link=nodes(workspace).find(n=>n.type==='Link'&&text(n)==='Build a Character');assert.ok(link);return link.props.href;};
  for(const c of data.classes){search=classLink(c).split('?')[1];assert.equal(search,`class=${c.id}`);render();assert.deepEqual(library().builds.slice(0,before.length),before);click(`New ${c.name} build`);assert.equal(library().builds.find(b=>b.id===library().activeId).classId,c.id);}
  for(const c of data.classes)for(const sub of c.subclasses){search=classLink(c,sub).split('?')[1];assert.equal(search,`class=${c.id}&subclass=${sub.id}`);render();click(`New ${sub.name} build`);const b=library().builds.find(b=>b.id===library().activeId);assert.equal(b.classId,c.id);assert.equal(b.subclassId,sub.id);assert.equal(b.level,1);}
  search='?class=trooper&subclass=sniper';render();click('New Trooper build');assert.equal(library().builds.find(b=>b.id===library().activeId).subclassId,'');
  search='?class=not-a-class';render();click('New build');assert.equal(library().builds.find(b=>b.id===library().activeId).classId,'jedi-knight');
  assert.deepEqual(library().builds.slice(0,before.length),before);
  console.log('PASS: all 8 class and 16 subclass Workshop deep-link creation flows, invalid URL fallback and preservation of existing builds.');
  console.log('PASS: Workshop mocked page handlers — edits, duplicate, tabs, comparison, invalid/valid import, delete, new build and autosave.');
}
