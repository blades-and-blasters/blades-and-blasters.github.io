import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdtempSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),ts=require('typescript');
const root=fileURLToPath(new URL('../',import.meta.url)),temp=mkdtempSync(join(tmpdir(),'bb-merchant-'));
try{
 const program=ts.createProgram(['merchantGenerator.ts','merchantPersistence.ts'].map(f=>join(root,'client/src/lib',f)),{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,strict:true,skipLibCheck:true,noEmitOnError:true,lib:['lib.es2022.d.ts','lib.dom.d.ts'],types:[],outDir:temp});
 const result=program.emit(),errors=[...ts.getPreEmitDiagnostics(program),...result.diagnostics];assert.equal(errors.length,0,ts.formatDiagnosticsWithColorAndContext(errors,{getCanonicalFileName:n=>n,getCurrentDirectory:()=>root,getNewLine:()=> '\n'}));
 const g=require(join(temp,'merchantGenerator.js')),p=require(join(temp,'merchantPersistence.js')),data=require(join(temp,'gameData.js'));
 const {catalogue,byKey,defaults,rarities,locations,specialties,circumstances,qualities,seededRandom,generateMerchant,generateSide,newMerchant,eligible,marketFor,merchantWarnings}=g;
 assert.equal(data.items.filter(i=>i.category==='Trade Goods').length,23);
 assert.ok(data.items.filter(i=>i.category==='Trade Goods').every(i=>i.description.includes('no direct mechanical benefit')));
 assert.ok(data.items.filter(i=>i.category==='Trade Goods'||i.category==='Illicit').every(i=>i.description.includes('barter or GM-approved restoration materials')));
 const economy=data.gmGuide.find(ch=>ch.id==='rewards-and-economy').description;
 for(const title of ['Salvage and Recovery','Battlefield Loot','Salvage Opportunities','Restoring Damaged Equipment','Restoration Materials and Bartering','Recovering Modifications and Modules','Salvage as a Reward'])assert.ok(economy.includes(title));
 for(const [condition,cost] of [['Lightly Damaged','10%'],['Heavily Damaged','25%'],['Inoperable','50%'],['Irreparably Destroyed','Cannot be restored']])assert.ok(economy.includes(`| ${condition} | ${cost} |`));
 assert.match(economy,/Microelectronics/);assert.match(economy,/Refined Alloys/);

 const sources=[['item',data.items],['weapon',data.weapons],['armor',data.armors],['weapon-mod',data.weaponModifications],['armor-mod',data.armorModifications],['speeder',data.speeders],['speeder-module',data.speederModules],['ship',data.ships],['ship-module',data.shipModules]];
 assert.equal(catalogue.length,sources.reduce((sum,[,rows])=>sum+rows.filter(e=>(e.price??e.cost)>0).length,0));
 assert.equal(byKey.size,catalogue.length);for(const [kind,rows] of sources)for(const row of rows.filter(e=>(e.price??e.cost)>0)){const e=byKey.get(`${kind}:${row.id}`);assert.equal(e.basePrice,row.price??row.cost);assert.equal(e.name,row.name);}
 assert.ok(catalogue.every(e=>!data.gadgets.some(x=>x.id===e.id)&&!data.forceAbilities.some(x=>x.id===e.id)));
 const illicit=catalogue.filter(e=>e.contraband);assert.equal(illicit.length,8);assert.ok(illicit.every(e=>e.trade&&e.restricted));assert.equal(byKey.get('item:spice').basePrice,1000);
 const gas=byKey.get('item:trade-tibanna-gas');assert.ok(gas.trade&&gas.restricted&&!gas.contraband);
 const black={...defaults,location:'Criminal stronghold',specialty:'Black market',quality:'Exclusive'};
 for(const e of illicit)for(const side of ['selling','buying']){assert.ok(eligible(e,black,side));for(const specialty of specialties.filter(s=>s!=='Black market'))assert.ok(!eligible(e,{...black,specialty},side));}
 assert.ok(eligible(gas,{...black,location:'Fuel refinery',specialty:'Commodities'},'selling'));assert.ok(!eligible(gas,{...black,location:'Remote outpost',specialty:'General goods'},'selling'));
 assert.equal(marketFor(gas,{...black,location:'Fuel refinery'}),'Surplus');assert.equal(marketFor(gas,{...black,location:'Industrial center'}),'Scarce');
 const seen=new Set();for(let i=0;i<250;i++){const m=generateMerchant(newMerchant(black),seededRandom(17000+i));for(const side of ['selling','buying','orders'])for(const l of m[side]){const e=byKey.get(l.key);if(e.contraband){seen.add(e.id);if(side!=='buying')assert.ok(l.quantity<=5);if(side==='buying')assert.ok(l.price>=Math.ceil(e.basePrice*1.05));}}}assert.equal(seen.size,8);
 console.log('PASS: Eight contraband trade lots, limited quantities, restricted access, regulated Tibanna Gas and premium demand.');
 const routine=g.routineStock;assert.equal(routine.length,14);assert.ok(routine.every(e=>e.rarity==='Common'&&!e.trade&&!e.restricted));
 for(const id of ['flashlight','fibercord','commlink'])assert.ok(g.isRoutineStock(byKey.get('item:'+id)));
 for(const id of ['bacta-patch','smoke-grenade','trade-raw-ore','emergency-shield-generator'])assert.ok(!g.isRoutineStock(byKey.get('item:'+id)));
 const routineLine={key:'item:flashlight',quantity:2,price:300,locked:true};
 const nonRoutineLine={key:'item:bacta-patch',quantity:1,price:250,locked:true};
 const routineMerchant={...newMerchant(defaults),selling:[routineLine,nonRoutineLine],buying:[routineLine],orders:[routineLine]};
 assert.equal(g.rollableCatalogue.length,catalogue.length-routine.length);
 assert.ok(g.rollableCatalogue.every(e=>!g.isRoutineStock(e)));
 assert.ok(p.isMerchant(routineMerchant)); // Old backups remain valid.
 const clean=g.withoutRoutineStock(routineMerchant);
 assert.deepEqual(clean.selling,[nonRoutineLine]);assert.deepEqual(clean.buying,[]);assert.deepEqual(clean.orders,[]);
 for(const side of ['selling','buying','orders']){
   const m=generateSide(routineMerchant,side,seededRandom(4));
   assert.ok(m.selling.some(l=>l.key===nonRoutineLine.key&&l.locked&&l.price===250));
   for(const s of ['selling','buying','orders'])assert.ok(m[s].every(l=>!g.isRoutineStock(byKey.get(l.key))));
 }
 const legacy={version:1,activeId:routineMerchant.id,merchants:[routineMerchant]};
 assert.deepEqual(p.parseLibrary(legacy).merchants,[clean]);
 const retired={key:'armor-mod:compression-frame',quantity:1,price:7000,locked:true};
 const retiredMerchant={...clean,selling:[...clean.selling,retired],buying:[retired],orders:[retired]};
 assert.deepEqual(p.parseLibrary({...legacy,merchants:[retiredMerchant]}).merchants,[clean]);
 assert.ok(!byKey.has(retired.key));assert.equal(byKey.get('armor-mod:blast-dampeners').basePrice,20000);assert.equal(byKey.get('armor-mod:airtight-seals').basePrice,10000);

 assert.deepEqual(p.loadLibrary({getItem:()=>JSON.stringify(legacy)}).library.merchants,[clean]);
 assert.deepEqual(p.importMerchants(legacy,legacy).merchants[1].selling,[nonRoutineLine]);
 assert.deepEqual(generateMerchant(routineMerchant,seededRandom(4)),generateMerchant(clean,seededRandom(4)));
 assert.match(g.merchantText(routineMerchant),/Everyday gear is normally available/);
 assert.doesNotMatch(g.merchantText(routineMerchant),/Flashlight/);
 for(const e of routine)for(const side of ['selling','buying','orders'])for(const circumstance of circumstances)assert.ok(!eligible(e,{...defaults,circumstance},side));
 console.log('PASS: Routine gear excluded from all rolled lists, migrated legacy rows and exports; non-routine locks and canonical prices retained.');
 let count=0,empty=0,exceptionalOrders=0,exceptionalStock=0;
 for(const location of locations)for(const specialty of specialties)for(const circumstance of circumstances)for(const quality of qualities){const config={...defaults,location,specialty,circumstance,quality};const m=generateMerchant(newMerchant(config),seededRandom(++count));assert.ok(p.isMerchant(m));assert.deepEqual(merchantWarnings(m),[]);if(!m.selling.length)empty++;for(const side of ['selling','buying','orders']){assert.equal(new Set(m[side].map(l=>l.key)).size,m[side].length);for(const l of m[side]){const e=byKey.get(l.key);assert.ok(eligible(e,config,side));assert.ok(!g.isRoutineStock(e));if(side==='buying')assert.ok(!('quantity' in l));else assert.ok(l.quantity>0&&l.quantity<=30);assert.ok(l.price>0);if(side==='buying'){assert.ok(l.price>=Math.ceil(e.basePrice*1.05)&&l.price>e.basePrice);assert.ok(![...m.selling,...m.orders].some(x=>x.key===l.key));}if(side==='selling'){assert.ok(e.rarity==='Exceptional'||rarities.indexOf(e.rarity)<=g.rarityCap(config));if(!e.trade&&['Rare','Very Rare'].includes(e.rarity))assert.equal(l.quantity,1);}if(e.rarity==='Exceptional'){assert.equal(quality,'Exclusive');if(side==='orders')exceptionalOrders++;else{assert.equal(side,'selling');exceptionalStock++;assert.ok(g.exceptionalStockChance(config)>0);assert.equal(l.quantity,1);}}}}assert.ok(!m.orders.some(l=>m.selling.some(s=>s.key===l.key)));assert.ok(m.selling.filter(l=>byKey.get(l.key).rarity==='Exceptional').length<=1);}
 assert.ok(exceptionalStock>0);
 // Exceptional special orders are rare; exercise eligible contacts directly too.
 const orderRandom=seededRandom(123);
 for(let i=0;i<500;i++){const m=generateMerchant(newMerchant({...defaults,location:'Trade hub',specialty:'Arms & armor',quality:'Exclusive'}),orderRandom);exceptionalOrders+=m.orders.filter(l=>byKey.get(l.key).rarity==='Exceptional').length;}
 assert.ok(exceptionalOrders>0);
 const elite={...defaults,location:'Trade hub',specialty:'Arms & armor',quality:'Exclusive',circumstance:'Prosperous',stockSize:40};
 const exceptionalLines=m=>m.selling.filter(l=>byKey.get(l.key).rarity==='Exceptional');
 for(const [circumstance,chance] of [['Prosperous',.2],['Stable',.1],['At war',.05]]){
  const config={...elite,circumstance};assert.equal(g.exceptionalStockChance(config),chance);
  // Explicit boundary: stock size is fixed so the first random draw is the exceptional-stock gate.
  for(const [draw,expected] of [[chance-0.000001,1],[chance,0],[0.9999,0]]){let first=true;const m=generateSide(newMerchant(config),'selling',()=>{if(first){first=false;return draw;}return .5;});assert.equal(exceptionalLines(m).length,expected);}
 }
 for(const config of [{...elite,quality:'Established'},{...elite,location:'Remote outpost'},{...elite,specialty:'General goods'},{...elite,specialty:'Medical'}]){assert.equal(g.exceptionalStockChance(config),0);assert.equal(exceptionalLines(generateSide(newMerchant(config),'selling',()=>0)).length,0);}
 const random=seededRandom(87261);let successes=0;for(let i=0;i<5000;i++){const m=generateSide(newMerchant(elite),'selling',random);const n=exceptionalLines(m).length;assert.ok(n<=1);successes+=n;}assert.ok(successes>=850&&successes<=1150,`Exceptional stock frequency ${successes}/5000`);
 const unlocked=generateSide(newMerchant(elite),'selling',()=>0);const lockedElite={...unlocked,selling:exceptionalLines(unlocked).map(l=>({...l,locked:true}))};assert.deepEqual(exceptionalLines(generateSide(lockedElite,'selling',()=>0)),lockedElite.selling);
 console.log(`PASS: Exceptional stock gate, boundary and eligibility checks, locked-stock preservation; ${successes}/5000 prosperous Exclusive merchant rolls (${(successes/50).toFixed(2)}%).`);

 const c={...defaults,location:'Mining colony',specialty:'Commodities',quality:'Established'};const industrial={...c,location:'Industrial center'};const ore=byKey.get('item:trade-raw-ore');assert.equal(marketFor(ore,c),'Surplus');assert.equal(marketFor(ore,industrial),'Scarce');assert.equal(marketFor(byKey.get('item:trade-medical-cargo'),{...c,circumstance:'At war'}),'Critical shortage');
 let opportunities=0,net=0;
 for(let seed=1;seed<=500;seed++){const a=generateMerchant(newMerchant(c),seededRandom(seed));const b=generateMerchant(newMerchant(industrial),seededRandom(seed*113));const s=a.selling.find(l=>l.key===ore.key),d=b.buying.find(l=>l.key===ore.key);if(s&&d){const n=s.quantity;assert.ok(d.price>s.price);opportunities++;net+=n*(d.price-s.price);}}
 assert.ok(opportunities>250,`Only ${opportunities} ore trade opportunities`);
 const source=generateMerchant(newMerchant({...c,stockSize:6,demandSize:6}),seededRandom(99));const locked={...source,selling:source.selling.map((l,i)=>i===0?{...l,locked:true,price:1234,quantity:0}:l)};const result2=generateMerchant(locked,seededRandom(123));assert.deepEqual(result2.selling.find(l=>l.key===locked.selling[0].key),locked.selling[0]);const partial=generateSide(locked,'buying',seededRandom(44));assert.deepEqual(partial.selling,locked.selling);assert.deepEqual(partial.orders,locked.orders);
 const before=JSON.stringify(locked);generateMerchant(locked,seededRandom(1));assert.equal(JSON.stringify(locked),before);
 assert.deepEqual(generateMerchant(source,seededRandom(3)),generateMerchant(source,seededRandom(3)));
 const lib={version:1,activeId:source.id,merchants:[source]};let storage='';assert.ok(p.saveLibrary({setItem:(_,v)=>storage=v},lib));assert.deepEqual(p.loadLibrary({getItem:()=>storage}).library,lib);assert.ok(p.loadLibrary({getItem:()=>'{bad'}).warning);assert.ok(!p.saveLibrary({setItem:()=>{throw Error('quota')}},lib));const merged=p.importMerchants(lib,JSON.parse(storage));assert.equal(merged.merchants.length,2);assert.equal(merged.merchants[0].id,source.id);assert.notEqual(merged.activeId,source.id);
 for(const bad of [null,{...lib,version:2},{...lib,activeId:'missing'},{...lib,merchants:[{...source,selling:[{key:'gadget:fake',price:1,quantity:1,locked:false}]}]},{...lib,merchants:[{...source,buying:[{...source.buying[0],quantity:-1}]}]}])assert.throws(()=>p.parseLibrary(bad));
 assert.match(g.merchantText(source),/BUYING FROM PLAYERS/);
 for(const e of catalogue)for(const pricePercent of [25,50,100,300])for(const roll of [0,.999999]){const price=g.quote(e,{...c,pricePercent},'buying',()=>roll);assert.ok(price>=Math.ceil(e.basePrice*1.05)&&price>e.basePrice);}
 const old={...source,buying:[{key:ore.key,price:100,quantity:1,locked:true}]};assert.match(merchantWarnings(old).join(' '),/does not exceed base value/);assert.deepEqual(generateSide(old,'buying',seededRandom(17)).buying[0],{key:ore.key,price:100,locked:true});
 const conflicting={...source,selling:[{key:ore.key,price:100,quantity:1,locked:true}],buying:[{key:ore.key,price:110,quantity:1,locked:true}]};assert.match(merchantWarnings(conflicting).join(' '),/immediate resale profit/);
 // Demand quantity removal, context-specific variety, legacy migration and auto sizes.
 const legacyDemandLib={version:1,activeId:old.id,merchants:[old]};
 const migrated=p.parseLibrary(legacyDemandLib);
 assert.deepEqual(migrated.merchants[0].buying,[{key:ore.key,price:100,locked:true}]);
 let legacySaved='';assert.ok(p.saveLibrary({setItem:(_,v)=>legacySaved=v},legacyDemandLib));
 assert.deepEqual(JSON.parse(legacySaved),migrated);
 assert.deepEqual(p.importMerchants(lib,legacyDemandLib).merchants[1].buying,migrated.merchants[0].buying);
 assert.match(g.merchantText(old),/Raw Ore — 100 cr per lot/);
 assert.doesNotMatch(g.merchantText(old).split('BUYING FROM PLAYERS')[1].split('SPECIAL ORDERS')[0],/available|lot\(s\)/);
 const garage={...defaults,location:'Industrial center',specialty:'Vehicles',quality:'Established'};
 for(const id of ['microelectronics','machine-components','refined-alloys','fuel-cells']){
   const e=byKey.get('item:trade-'+id);assert.ok(eligible(e,garage,'buying'));assert.ok(!eligible(e,garage,'selling'));
 }
 const ranges=[[4,6],[6,10],[10,16],[12,18]];
 for(const [i,quality] of qualities.entries()){
   assert.deepEqual(g.demandRanges[quality],ranges[i]);
   for(let seed=1;seed<=100;seed++){
    const config={...defaults,location:'Trade hub',specialty:'General goods',quality};
    const m=generateSide(newMerchant(config),'buying',seededRandom(seed*17));
    assert.ok(m.buying.length>=ranges[i][0]&&m.buying.length<=ranges[i][1]);
    assert.ok(m.buying.every(l=>!('quantity' in l)));
   }
 }
 const overrideDemand=generateSide(newMerchant({...garage,demandSize:3}),'buying',seededRandom(22));assert.equal(overrideDemand.buying.length,3);
 console.log('PASS: Expanded demand ranges and specialty inputs, quantity-free buying rows/text, legacy migration, preserved locks and manual demand count.');
 // Route integration and TSX syntax (does not substitute for a real browser or production build).
 for(const [path,needle] of [['client/src/App.tsx','path="/merchant-generator"'],['client/src/components/Layout.tsx','href: "/merchant-generator"'],['client/src/pages/Home.tsx','href: "/merchant-generator"'],['client/src/lib/navigation.ts','"/merchant-generator"'],['client/src/lib/siteSearch.ts',"'/merchant-generator'"]])assert.ok(readFileSync(join(root,path),'utf8').includes(needle));
 for(const path of ['client/src/pages/MerchantGeneratorPage.tsx','client/src/pages/ItemsPage.tsx','client/src/App.tsx']){const code=readFileSync(join(root,path),'utf8');const res=ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX},reportDiagnostics:true,fileName:path});assert.equal(res.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);}
 // Exercise actual page and row controls with hook mocks, not a real browser.
 const values=[];let cursor=0,effects=[];const store=new Map();let copied='';
 const react={useState(initial){const i=cursor++;if(!(i in values))values[i]=typeof initial==='function'?initial():initial;return [values[i],v=>values[i]=typeof v==='function'?v(values[i]):v];},useRef(initial){const i=cursor++;if(!(i in values))values[i]={current:initial};return values[i];},useEffect(cb){effects.push(cb);}};
 const jsx=(type,props)=>({type,props:props??{}});const imports={'react':react,'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:Symbol('fragment')},'wouter':{Link:'Link'},'@/components/SitePrimitives':{PageHeader:'PageHeader'},'@/lib/merchantGenerator':g,'@/lib/merchantPersistence':p,'./merchant-generator.css':{}};
 const code=ts.transpileModule(readFileSync(join(root,'client/src/pages/MerchantGeneratorPage.tsx'),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 const pageModule={exports:{}};new Function('require','module','exports','window','navigator',code)(id=>{assert.ok(id in imports,id);return imports[id];},pageModule,pageModule.exports,{localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},confirm:()=>true},{clipboard:{writeText:async v=>{copied=v;}}});
 const nodes=t=>Array.isArray(t)?t.flatMap(nodes):t&&typeof t==='object'?[t,...nodes(t.props?.children)]:[];
 const text=t=>Array.isArray(t)?t.map(text).join(''):typeof t==='string'||typeof t==='number'?String(t):t&&typeof t==='object'?text(t.props?.children):'';
 let tree;function render(){cursor=0;effects=[];tree=pageModule.exports.default();effects.forEach(f=>f());}
 const find=fn=>{const n=nodes(tree).find(fn);assert.ok(n,'Control missing');return n;};
 const libNow=()=>p.parseLibrary(JSON.parse(store.get(p.STORAGE_KEY)));const active=()=>libNow().merchants.find(m=>m.id===libNow().activeId);
 const click=label=>{find(n=>n.type==='button'&&text(n)===label).props.onClick();render();};
 const change=(label,value)=>{find(n=>n.props.label===label&&typeof n.props.onChange==='function').props.onChange(value);render();};
 render();assert.ok(!text(tree).includes('Everyday gear — normally available without rolling'));assert.ok(!nodes(tree).some(n=>typeof n.type==='function'&&n.type.name==='ProfitCalculator'));assert.ok(!text(tree).includes('Trade run calculator'));assert.equal(libNow().merchants.length,1);change('Location','Mining colony');change('Specialization','Commodities');change('Merchant quality','Established');click('Generate all unlocked lists');assert.ok(active().selling.every(l=>byKey.get(l.key).trade));
 const rowComponent=find(n=>typeof n.type==='function'&&n.props.side==='selling');const rowTree=rowComponent.type(rowComponent.props);const override=nodes(rowTree).find(n=>n.type==='input'&&n.props.type==='checkbox'&&text(n)===''&&n.props['aria-label']===undefined);assert.ok(override);const rowCursor=cursor-3;override.props.onChange({target:{checked:true}});cursor=rowCursor;const overrideTree=rowComponent.type(rowComponent.props);assert.ok(nodes(overrideTree).some(n=>n.type==='option'&&n.props.value==='item:bacta-patch'));assert.ok(!nodes(overrideTree).some(n=>n.type==='option'&&g.routineStock.some(e=>e.key===n.props.value)));const first=active().selling[0];const name=byKey.get(first.key).name;const lock=nodes(rowTree).find(n=>n.props['aria-label']===`Lock ${name}`);assert.ok(lock);lock.props.onChange({target:{checked:true}});render();assert.ok(active().selling[0].locked);click('Generate all unlocked lists');assert.deepEqual(active().selling.find(l=>l.key===first.key),{...first,locked:true});
 const buyComponent=find(n=>typeof n.type==='function'&&n.props.side==='buying');const buyTree=buyComponent.type(buyComponent.props);
 assert.ok(!nodes(buyTree).some(n=>String(n.props['aria-label']).endsWith(' quantity')));
 assert.ok(!text(buyTree).includes('total demand value'));assert.ok(text(buyTree).includes('wanted goods'));
 assert.ok(nodes(buyTree).some(n=>String(n.props['aria-label']).endsWith(' unit price')));
 assert.ok(nodes(rowTree).some(n=>String(n.props['aria-label']).endsWith(' quantity')));
 click('Duplicate');assert.equal(libNow().merchants.length,2);click('New');assert.equal(libNow().merchants.length,3);click('Delete');assert.equal(libNow().merchants.length,2);
 await find(n=>n.type==='button'&&text(n)==='Copy for VTT').props.onClick();render();assert.match(copied,/SELLING TO PLAYERS/);
 const file=find(n=>n.type==='input'&&n.props.type==='file');file.props.onChange({target:{files:[{size:20,text:async()=>'{bad'}],value:'x'}});await Promise.resolve();await Promise.resolve();render();assert.equal(libNow().merchants.length,2);
 file.props.onChange({target:{files:[{size:100,text:async()=>JSON.stringify(libNow())}],value:'x'}});await Promise.resolve();await Promise.resolve();render();assert.equal(libNow().merchants.length,4);
 console.log('PASS: mocked merchant page generation, context editing, lock, duplication, deletion, clipboard and valid/invalid JSON import.');
 console.log(`PASS: ${catalogue.length} canonical sale entries, ${count} context combinations, ${exceptionalOrders} exceptional special orders, ${exceptionalStock} exceptional stock entries; ${empty} valid empty-stock contexts.`);
 console.log(`PASS: ${opportunities}/500 matched ore trade routes, mean gross profit ${Math.round(net/opportunities)} cr when matched. Locked stock, independent regeneration, anti-buyback, backup validation, route wiring and TSX syntax passed.`);
}finally{rmSync(temp,{recursive:true,force:true});}
