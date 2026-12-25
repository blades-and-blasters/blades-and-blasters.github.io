import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdtempSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),ts=require('typescript');
const root=fileURLToPath(new URL('../',import.meta.url)),temp=mkdtempSync(join(tmpdir(),'bb-merchant-'));
try{
 const program=ts.createProgram(['merchantGenerator.ts','merchantPersistence.ts','sectorTracker.ts','operationPlanner.ts','planetGenerator.ts','factionTracker.ts'].map(f=>join(root,'client/src/lib',f)),{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,strict:true,skipLibCheck:true,noEmitOnError:true,lib:['lib.es2022.d.ts','lib.dom.d.ts'],types:[],outDir:temp});
 const result=program.emit(),errors=[...ts.getPreEmitDiagnostics(program),...result.diagnostics];assert.equal(errors.length,0,ts.formatDiagnosticsWithColorAndContext(errors,{getCanonicalFileName:n=>n,getCurrentDirectory:()=>root,getNewLine:()=> '\n'}));
 const g=require(join(temp,'merchantGenerator.js')),p=require(join(temp,'merchantPersistence.js')),data=require(join(temp,'gameData.js')),sectorTracker=require(join(temp,'sectorTracker.js')),op=require(join(temp,'operationPlanner.js')),planet=require(join(temp,'planetGenerator.js')),factions=require(join(temp,'factionTracker.js'));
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
 let count=0,empty=0,exceptionalOrders=0,exceptionalStock=0,procurementCount=0;
 for(const location of locations)for(const specialty of specialties)for(const circumstance of circumstances)for(const quality of qualities){const config={...defaults,location,specialty,circumstance,quality};const m=generateMerchant(newMerchant(config),seededRandom(++count));assert.ok(p.isMerchant(m));if(m.procurement){procurementCount++;assert.ok([m.procurement.offer,m.procurement.requirement,m.procurement.additionalPayment,m.procurement.complication].every(Boolean));}assert.deepEqual(merchantWarnings(m),[]);if(!m.selling.length)empty++;for(const side of ['selling','buying','orders']){assert.equal(new Set(m[side].map(l=>l.key)).size,m[side].length);for(const l of m[side]){const e=byKey.get(l.key);assert.ok(eligible(e,config,side));assert.ok(!g.isRoutineStock(e));if(side==='buying')assert.ok(!('quantity' in l));else assert.ok(l.quantity>0&&l.quantity<=30);assert.ok(l.price>0);assert.equal(l.price%10,0);if(side==='buying'){assert.ok(l.price>=Math.ceil(e.basePrice*105/100)&&l.price>e.basePrice);assert.ok(![...m.selling,...m.orders].some(x=>x.key===l.key));}if(side==='selling'){assert.ok(e.rarity==='Exceptional'||rarities.indexOf(e.rarity)<=g.rarityCap(config));if(!e.trade&&['Rare','Very Rare'].includes(e.rarity))assert.equal(l.quantity,1);}if(e.rarity==='Exceptional'){assert.equal(quality,'Exclusive');if(side==='orders')exceptionalOrders++;else{assert.equal(side,'selling');exceptionalStock++;assert.ok(g.exceptionalStockChance(config)>0);assert.equal(l.quantity,1);}}}}assert.ok(!m.orders.some(l=>m.selling.some(s=>s.key===l.key)));assert.ok(m.selling.filter(l=>byKey.get(l.key).rarity==='Exceptional').length<=1);}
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
 for(const e of catalogue)for(const pricePercent of [25,50,100,300])for(const roll of [0,.999999]){const price=g.quote(e,{...c,pricePercent},'buying',()=>roll);assert.ok(price>=Math.ceil(e.basePrice*105/100)&&price>e.basePrice);assert.equal(price%10,0);}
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
 // Rounded quotes, including the exact floor for low multipliers and orders.
 const pricingRanges={Surplus:[[60,85],[105,110]],Abundant:[[85,100],[105,115]],Normal:[[100,120],[110,125]],Scarce:[[125,160],[125,150]],'Critical shortage':[[160,225],[150,200]]};
 for(const e of catalogue)for(const pricePercent of [25,77,100,300])for(const side of ['selling','buying','orders'])for(const roll of [0,.999999]){
   const config={...c,pricePercent};
   const range=pricingRanges[marketFor(e,config)][side==='buying'?1:0];
   const pct=range[roll===0?0:1];
   const raw=e.basePrice*pct*pricePercent*(side==='orders'?125:100)/1000000;
   const floor=side==='buying'?Math.ceil(Math.max(e.basePrice*105,(e.basePrice+1)*100)/1000)*10:10;
   assert.equal(g.quote(e,config,side,()=>roll),Math.max(floor,Math.round(raw/10)*10));
 }
 const odd={...source,selling:[{...source.selling[0],price:1237,locked:true}],buying:[{...source.buying[0],price:983,locked:true}]};
 assert.deepEqual(p.parseLibrary({version:1,activeId:odd.id,merchants:[odd]}).merchants[0],odd);
 const oddGenerated=generateMerchant(odd,seededRandom(710));assert.equal(oddGenerated.selling.find(l=>l.key===odd.selling[0].key).price,1237);assert.equal(oddGenerated.buying.find(l=>l.key===odd.buying[0].key).price,983);
 assert.ok(procurementCount>250&&procurementCount<550,`Procurement opportunities: ${procurementCount}/${count}`);
 assert.equal(g.procurementChance,.15);
 // The proposal references an actual eligible order and does not affect inventories.
 const shipDealer={...defaults,location:'Trade hub',specialty:'Starships',quality:'Exclusive'};
 const shipOrder=rollableOrder();
 function rollableOrder(){return catalogue.find(e=>e.kind==='ship-module'&&eligible(e,shipDealer,'orders')&&!e.restricted&&e.basePrice>=10000);}
 assert.ok(shipOrder);
 const shipCargo=byKey.get('item:trade-microelectronics');assert.ok(eligible(shipCargo,shipDealer,'buying'));
 const shipMerchant={...newMerchant(shipDealer),orders:[{key:shipOrder.key,quantity:1,price:20000,locked:true}],buying:[{key:shipCargo.key,price:1500,locked:true}]};
 const shipProposal=g.generateProcurement(shipMerchant,()=>0);
 assert.ok(shipProposal.procurement.offer.includes(shipOrder.name));
 assert.match(shipProposal.procurement.requirement,/1 lot of Microelectronics/);assert.match(shipProposal.procurement.additionalPayment,/18,500 cr/);
 assert.deepEqual(shipProposal.selling,shipMerchant.selling);assert.deepEqual(shipProposal.buying,shipMerchant.buying);assert.deepEqual(shipProposal.orders,shipMerchant.orders);
 assert.equal(g.rollProcurement(shipMerchant,()=>.15).procurement,undefined);
 assert.ok(g.rollProcurement(shipMerchant,()=>.149999).procurement);
 assert.equal(g.rollProcurement(shipProposal,()=>.99).procurement,undefined);
 assert.equal(g.removeProcurement(shipProposal).procurement,undefined);
 const lockedProposal={...shipProposal,procurement:{...shipProposal.procurement,locked:true}};
 assert.deepEqual(g.generateProcurement(lockedProposal,()=>.99),lockedProposal);
 assert.deepEqual(generateMerchant(lockedProposal,seededRandom(3)).procurement,lockedProposal.procurement);
 assert.deepEqual(generateSide(lockedProposal,'buying',seededRandom(5)).procurement,lockedProposal.procurement);
 const procLib={version:1,activeId:lockedProposal.id,merchants:[lockedProposal]};
 let procSaved='';assert.ok(p.saveLibrary({setItem:(_,v)=>procSaved=v},procLib));assert.deepEqual(p.loadLibrary({getItem:()=>procSaved}).library,procLib);
 assert.deepEqual(p.importMerchants(lib,procLib).merchants[1].procurement,lockedProposal.procurement);
 assert.match(g.merchantText(lockedProposal),/PROCUREMENT OPPORTUNITY/);for(const value of Object.values(lockedProposal.procurement).filter(v=>typeof v==='string'))assert.ok(g.merchantText(lockedProposal).includes(value));
 assert.throws(()=>p.parseLibrary({...procLib,merchants:[{...lockedProposal,procurement:{...lockedProposal.procurement,offer:123}}]}));
 assert.ok(!p.parseLibrary({version:1,activeId:shipMerchant.id,merchants:[shipMerchant]}).merchants[0].procurement);
 const remote={...newMerchant({...defaults,location:'Remote outpost',specialty:'General goods',quality:'Small-time'}),orders:[{key:'ship-module:tractor-beam',quantity:1,price:80000,locked:true}]};
 assert.doesNotMatch(g.generateProcurement(remote,()=>0).procurement.offer,/Tractor Beam/);
 assert.match(economy,/Merchant Procurement/);
 console.log(`PASS: Rounded generated quotes, unchanged manual prices, ${procurementCount}/${count} procurement rolls; contextual order and barter proposal, locks, export and legacy compatibility.`);
 // Prosperous and Impoverished market distinctions.
 const rich={...defaults,location:'Trade hub',specialty:'General goods',quality:'Established',circumstance:'Prosperous'};
 const poor={...rich,circumstance:'Impoverished'};
 const stable={...rich,circumstance:'Stable'};
 const common=byKey.get('item:bacta-patch');assert.ok(common.rarity==='Common'&&eligible(common,stable,'buying'));
 assert.ok(!eligible(common,rich,'buying'));assert.ok(eligible(common,rich,'selling'));
 assert.ok(eligible(ore,rich,'buying')); // Common trade lots are not secondhand equipment.
 const luxuryIds=['luxury-goods','luxury-spirits','exotic-spices','historical-artifacts','fine-textiles'];
 const stapleIds=['agricultural-produce','processed-foodstuffs','water-reserves','medical-cargo','pharmaceutical-compounds'];
 for(const location of locations)for(const id of luxuryIds){
   const e=byKey.get('item:trade-'+id),config={...poor,location,specialty:'Commodities',quality:'Exclusive'};
   assert.ok(!eligible(e,config,'buying'));
   if(!g.profiles[location].exports.includes(e.id)) {
     assert.ok(!eligible(e,config,'selling'));assert.ok(!eligible(e,config,'orders'));
     assert.equal(marketFor(e,config),'Normal');
   }
 }
 const textiles=byKey.get('item:trade-fine-textiles');assert.ok(eligible(textiles,poor,'selling'));assert.equal(marketFor(textiles,poor),'Surplus');
 assert.equal(marketFor(byKey.get('item:trade-luxury-goods'),rich),'Scarce');
 for(const id of stapleIds){
   const e=byKey.get('item:trade-'+id);
   const mining={...poor,location:'Mining colony',specialty:'Vehicles'};
   assert.ok(eligible(e,mining,'buying'));assert.equal(marketFor(e,mining),'Scarce');
 }
 assert.equal(marketFor(byKey.get('item:trade-agricultural-produce'),{...poor,location:'Agricultural world'}),'Surplus');
 for(const quality of qualities)for(const [circumstance,multiplier] of [['Stable',1],['Prosperous',1.25],['Impoverished',.75],['At war',1]]){
   const config={...stable,quality,circumstance};
   assert.equal(g.stockSizeMultiplier(config),multiplier);
   for(const [roll,index] of [[0,0],[.999999,1]]){
     const expected=Math.round(g.stockRanges[quality][index]*multiplier);
     assert.equal(g.generatedStockSize(config,()=>roll),expected);
     assert.equal(g.generatedStockSize({...config,stockSize:7},()=>roll),7);
   }
 }
 const dealer={...stable,specialty:'Arms & armor',quality:'Exclusive',stockSize:10};
 let rareShares={Stable:0,Prosperous:0,Impoverished:0};
 for(const circumstance of Object.keys(rareShares)){
   const config={...dealer,circumstance};
   const rng=seededRandom(376);
   for(let i=0;i<400;i++){
     const m=generateSide(newMerchant(config),'selling',rng);
     assert.equal(m.selling.length,10);
     rareShares[circumstance]+=m.selling.filter(l=>['Rare','Very Rare'].includes(byKey.get(l.key).rarity)).length;
   }
 }
 assert.ok(rareShares.Prosperous>rareShares.Stable&&rareShares.Stable>rareShares.Impoverished,JSON.stringify(rareShares));
 assert.equal(g.rarityCap(rich),g.rarityCap(poor));
 for(const e of catalogue){
   const r=e.rarity;
   assert.equal(g.circumstanceWeight(e,rich,'selling'),!e.trade&&['Rare','Very Rare'].includes(r)?2:1);
   assert.equal(g.circumstanceWeight(e,poor,'buying'),!e.trade&&['Common','Uncommon'].includes(r)?2:1);
 }
 const oldCommon={...newMerchant(rich),buying:[{key:common.key,price:257,locked:true}]};
 assert.deepEqual(generateSide(oldCommon,'buying',seededRandom(1)).buying[0],oldCommon.buying[0]);
 assert.match(merchantWarnings(oldCommon).join(' '),/outside current context/);
 console.log('PASS: Prosperous/Impoverished market eligibility, localized luxuries, essential demand, stock count overrides, unchanged rarity ceilings, preserved legacy locks; rarity bias '+JSON.stringify(rareShares));
 // Galactic sector tracker: editable defaults, event precedence, privacy and merchant/operation integration.
 const st=sectorTracker;
 const campaign=st.newTracker();assert.equal(campaign.sectors.length,15);assert.deepEqual(st.parseTracker(campaign),campaign);
 assert.ok(campaign.sectors.every(s=>!s.controller&&s.political==='Unspecified'&&s.economy==='Stable'&&s.security==='Unspecified'));
 assert.equal(new Set(campaign.sectors.map(s=>s.id)).size,15);
 assert.ok(campaign.sectors.some(s=>s.name==='Hutt Space'));assert.ok(campaign.sectors.some(s=>s.name==='Corporate Sector'));
 const publicRegion={...campaign.sectors[0],name:'Known Region',controller:'SECRET CONTROLLER',controllerKnown:false,statusKnown:false,tradeKnown:false,factions:'Known faction',secretFactions:'SECRET FACTION',locations:'Known station',secretLocations:'SECRET STATION',publicNotes:'Known rumor',notes:'SECRET NOTES',economy:'Blockaded',imports:['trade-raw-ore'],exports:[],events:[
   {...st.newSectorEvent(),name:'Hidden military movement',summary:'SECRET EVENT SUMMARY',notes:'SECRET EVENT NOTES',imports:['trade-luxury-goods']},
   {...st.newSectorEvent(),name:'Known shortage',public:true,summary:'Public event summary',notes:'PRIVATE CAUSE',exports:['trade-raw-ore']},
 ]};
 const hiddenRegion={...campaign.sectors[1],name:'SECRET REGION',public:false,identity:'SECRET DESCRIPTION'};
 let state=st.updateSector(st.updateSector(campaign,publicRegion),hiddenRegion);
 const publicText=st.trackerText(state,true),gmText=st.trackerText(state,false);
 for(const secret of ['SECRET CONTROLLER','SECRET FACTION','SECRET STATION','SECRET NOTES','SECRET EVENT SUMMARY','SECRET EVENT NOTES','PRIVATE CAUSE','SECRET REGION','SECRET DESCRIPTION','Hidden military movement']){assert.ok(!publicText.includes(secret),secret);assert.ok(gmText.includes(secret),secret);}
 assert.ok(!publicText.includes('Blockaded'));assert.ok(!publicText.split('Known Region')[1].split('Colonies')[0].includes('Imports:')); // hidden trade and status on selected region
 for(const known of ['Known Region','Known faction','Known station','Public event summary','Known shortage'])assert.ok(publicText.includes(known));
 // An operation created from a sector puts sensitive information exclusively in GM fields.
 const operation={...op.makeOperation(),...st.operationSectorContext(state,publicRegion)};
 assert.match(op.gmExport(operation),/SECRET FACTION/);assert.doesNotMatch(op.playerExport(operation),/SECRET|Known Region/);
 assert.equal(operation.setting,'Known Region');
 const initialRegion={...st.newSector('Market test'),economy:'Prosperous',imports:['trade-raw-ore'],exports:['trade-medical-cargo'],restrictedGoods:['trade-tibanna-gas'],events:[{...st.newSectorEvent(),name:'New supply',exports:['trade-raw-ore'],imports:['trade-medical-cargo']}]};
 const snapshot=st.regionalMarket(initialRegion);
 assert.deepEqual(snapshot.imports,['trade-medical-cargo']);assert.deepEqual(snapshot.exports,['trade-raw-ore']);
 const resolved={...initialRegion,events:initialRegion.events.map(e=>({...e,status:'Resolved'}))};
 assert.deepEqual(st.regionalMarket(resolved).imports,['trade-raw-ore']);assert.deepEqual(st.regionalMarket(resolved).exports,['trade-medical-cargo']);
 const config=st.applySector({...defaults,location:'Industrial center',specialty:'Commodities',quality:'Exclusive'},initialRegion);
 assert.equal(config.circumstance,'Prosperous');assert.equal(g.marketFor(ore,config),'Scarce'); // local importer overrides regional surplus
 const marketConfig=st.applySector({...config,location:'Trade hub'},initialRegion);
 assert.equal(g.marketFor(ore,marketConfig),'Surplus');assert.equal(g.marketFor(byKey.get('item:trade-medical-cargo'),marketConfig),'Scarce');
 for(const side of ['selling','buying','orders'])assert.ok(!eligible(gas,marketConfig,side));
 assert.ok(p.isConfig(config));assert.ok(!p.isConfig({...config,regionalMarket:{...snapshot,exports:['not-a-trade-good']}}));
 const linked=generateMerchant(newMerchant(marketConfig),seededRandom(40));assert.ok(p.isMerchant(linked));
 assert.deepEqual(p.parseLibrary({version:1,activeId:linked.id,merchants:[linked]}).merchants,[linked]);
 const refreshed=st.applySector(linked.config,resolved);assert.equal(g.marketFor(ore,refreshed),'Scarce');assert.equal(g.marketFor(ore,linked.config),'Surplus');assert.equal(st.detachSector(refreshed).regionalMarket,undefined);
 assert.equal(g.rarityCap(linked.config),g.rarityCap(st.detachSector(linked.config)));
 // Repeated generation across regions, locations and specialties retains eligibility and price floors.
 let linkedCount=0;
 for(const region of campaign.sectors)for(const location of locations)for(const specialty of specialties){
   const config=st.applySector({...defaults,location,specialty,quality:qualities[linkedCount%4]},region);
   const merchant=generateMerchant(newMerchant(config),seededRandom(++linkedCount));assert.ok(p.isMerchant(merchant));
   for(const side of ['selling','buying','orders'])for(const line of merchant[side]){
    const e=byKey.get(line.key);assert.ok(eligible(e,config,side));assert.equal(line.price%10,0);
    if(side==='buying')assert.ok(line.price>=Math.ceil(e.basePrice*105/100));
   }
 }
 state=st.connectSectors(state,state.sectors[0].id,state.sectors[2].id,true);assert.ok(state.sectors[0].connections.includes(state.sectors[2].id));assert.ok(state.sectors[2].connections.includes(state.sectors[0].id));
 const splitState=st.splitSector(state,publicRegion.id);assert.equal(splitState.sectors.length,16);assert.ok(splitState.sectors.find(s=>s.id===splitState.activeId).connections.includes(publicRegion.id));assert.deepEqual(st.parseTracker(splitState),splitState);
 const mergedState=st.mergeSectors(splitState,publicRegion.id,hiddenRegion.id);assert.equal(mergedState.sectors.length,15);assert.ok(!mergedState.sectors.find(s=>s.id===publicRegion.id).public);assert.equal(mergedState.sectors.find(s=>s.id===publicRegion.id).economy,'Blockaded');assert.deepEqual(st.parseTracker(mergedState),mergedState);
 const removedState=st.removeSector(mergedState,mergedState.activeId);assert.equal(removedState.sectors.length,14);assert.deepEqual(st.parseTracker(removedState),removedState);
 let savedTracker='';assert.ok(st.saveTracker({setItem:(_,value)=>savedTracker=value},splitState));assert.deepEqual(st.loadTracker({getItem:()=>savedTracker}).tracker,splitState);assert.ok(st.loadTracker({getItem:()=>'{broken'}).warning);
 assert.throws(()=>st.parseTracker({...campaign,version:2}));assert.throws(()=>st.parseTracker({...campaign,activeId:'bad'}));
 for(const t of st.eventTemplates){const event=st.eventFromTemplate(t.name,'Day 1');assert.ok(!event.public);assert.equal(event.date,'Day 1');assert.ok(event.imports.concat(event.exports).every(id=>g.tradeIds.has(id)));}
 assert.match(economy,/Galactic Sector Tracker/);
 console.log(`PASS: 15 sector defaults, ${linkedCount} sector-linked merchant contexts, event resolution, local precedence, restricted trade, privacy, operation snapshots, split/merge/delete, validated backups and event templates.`);
 // Planet generator: names, contextual hazards, market snapshots, public/GM separation, backup validation.
 assert.ok(planet.planetNames.length>5000);assert.equal(new Set(planet.planetNames.map(n=>n.toLowerCase())).size,planet.planetNames.length);
 const taken=planet.planetNames.slice(0,planet.planetNames.length-1);
 assert.equal(planet.planetName(taken,()=>0),planet.planetNames.at(-1));
 let worlds=0;
 for(const archetype of planet.archetypes)for(let seed=0;seed<100;seed++){
   const w=planet.generatePlanet({archetype,sector:campaign.sectors[seed%15]},seededRandom(seed+837));
   assert.equal(w.archetype,archetype);assert.ok(w.pois.length>=4&&w.pois.length<=5);assert.ok(w.events.length>=1&&w.events.length<=3);
   assert.ok(w.hazards.every(id=>planet.hazardFor(id)),w.hazards.join(','));
   assert.ok(w.hazards.some(id=>planet.hazardFor(id).layer==='Tactical'));
   if(archetype==='Barren'){assert.ok(w.hazards.includes('vacuum'));assert.equal(w.atmosphere,'Airless');}
   assert.deepEqual(planet.parsePlanets({version:1,activeId:w.id,planets:[w]}).planets,[w]);
   const c=planet.applyPlanet({...defaults,specialty:'Commodities',quality:'Exclusive'},w,campaign.sectors[seed%15]);assert.ok(p.isConfig(c));assert.equal(c.location,w.location);assert.equal(c.circumstance,w.economy);
   const m=generateMerchant(newMerchant(c),seededRandom(seed+100));assert.ok(p.isMerchant(m));
   assert.deepEqual(p.parseLibrary({version:1,activeId:m.id,merchants:[m]}).merchants,[m]);
   for(const side of ['selling','buying','orders'])for(const l of m[side])assert.ok(eligible(byKey.get(l.key),c,side));
   worlds++;
 }
 const raw=planet.generatePlanet({archetype:'Industrial',sector:publicRegion},seededRandom(190));
 const world={...raw,name:'Example world',location:'Industrial center',economy:'Stable',imports:['trade-raw-ore'],exports:[],restrictedGoods:['trade-tibanna-gas'],notes:'SECRET WORLD NOTES',pois:[{...planet.newPOI(),name:'SECRET POI',description:'SECRET LOCATION DESCRIPTION'},{...planet.newPOI(),name:'Known POI',public:true,description:'Public description',notes:'SECRET POI NOTES'}],events:[{...planet.newPlanetEvent(),name:'SECRET PLANET EVENT',imports:[],exports:['trade-raw-ore']}]};
 const pc=planet.applyPlanet({...defaults,specialty:'Commodities',quality:'Exclusive'},world,publicRegion);
 assert.equal(marketFor(ore,pc),'Surplus');assert.ok(!eligible(gas,pc,'selling'));
 const resolvedWorld={...world,events:world.events.map(e=>({...e,status:'Resolved'}))};
 assert.equal(marketFor(ore,planet.applyPlanet(pc,resolvedWorld,publicRegion)),'Scarce');assert.equal(marketFor(ore,pc),'Surplus');
 assert.equal(st.applySector(pc,publicRegion).planetMarket.planetId,world.id);assert.equal(st.applySector(pc,hiddenRegion).planetMarket,undefined);assert.equal(planet.detachPlanet(pc).planetMarket,undefined);
 const player=planet.planetText(world,true,publicRegion),gm=planet.planetText(world,false,publicRegion);
 assert.doesNotMatch(player,/SECRET/);assert.match(player,/Known POI/);assert.match(gm,/SECRET PLANET EVENT/);
 const mission=planet.operationOnPlanet(world,state);assert.equal(mission.records.locations.length,world.pois.length+1+world.facilities.length);assert.equal(mission.records.events.length,1);assert.doesNotMatch(op.playerExport(mission),/SECRET/);assert.match(op.playerExport(mission),/Known POI/);assert.match(op.gmExport(mission),/SECRET PLANET EVENT/);
 assert.equal(planet.operationOnPlanet(resolvedWorld,state).records.events.length,0);
 const planetLib={version:1,activeId:world.id,planets:[world]};let storedPlanets='';
 assert.ok(planet.savePlanets({setItem:(_,v)=>storedPlanets=v},planetLib));assert.deepEqual(planet.loadPlanets({getItem:()=>storedPlanets}).library,planetLib);
 assert.throws(()=>planet.parsePlanets({...planetLib,planets:[world,world]}));assert.throws(()=>planet.parsePlanets({...planetLib,planets:[{...world,exports:['not-a-good']}]}));assert.ok(planet.loadPlanets({getItem:()=>'{bad'}).warning);
 console.log(`PASS: ${planet.planetNames.length} unique planet names, ${worlds} generated worlds and linked merchants, hazard references, event resolution, private exports, independent snapshots, validated persistence.`);
 // Planet link must create a NEW merchant with the actual planet's defaults.
 const industrialPlanet=planet.generatePlanet({archetype:'Industrial',sector:publicRegion},seededRandom(203));
 const linkedIndustrial=planet.merchantOnPlanet(industrialPlanet,publicRegion,seededRandom(204));
 assert.equal(linkedIndustrial.config.location,industrialPlanet.location);
 assert.equal(linkedIndustrial.config.circumstance,industrialPlanet.economy);
 assert.equal(linkedIndustrial.config.planetMarket.planetId,industrialPlanet.id);
 assert.equal(linkedIndustrial.config.regionalMarket.sectorId,publicRegion.id);
 assert.equal(linkedIndustrial.config.specialty,defaults.specialty);
 assert.equal(linkedIndustrial.config.quality,defaults.quality);
 assert.ok(p.isMerchant(linkedIndustrial));
 assert.notEqual(linkedIndustrial.id,linked.id);
 for(const side of ['selling','buying','orders'])for(const line of linkedIndustrial[side])assert.ok(eligible(byKey.get(line.key),linkedIndustrial.config,side));
 // Faction tracker: shared assignments, independent presence and disposition, validated persistence, privacy and operation snapshots.
 const planetPlace={kind:'planet',id:industrialPlanet.id,name:industrialPlanet.name,known:true};
 const sectorPlace={kind:'sector',id:publicRegion.id,name:publicRegion.name,known:true};
 const otherPlace={kind:'sector',id:hiddenRegion.id,name:hiddenRegion.name,known:false};
 let guild={...factions.newFaction('Known guild'),type:'Guild',power:'Galactic',known:true,publicInfo:'Public guild description',partyDisposition:'Friendly',partyKnown:true,partyNotes:'SECRET OBLIGATION',methods:'SECRET METHODS',secrets:'SECRET PLANS'};
 guild=factions.assignPresence(factions.assignPresence(factions.assignPresence(guild,planetPlace,'Minor'),sectorPlace,'Influential'),otherPlace,'Covert');
 guild={...guild,presences:guild.presences.map(x=>({...x,known:x.kind==='planet'||x.placeId===otherPlace.id,notes:'SECRET LOCAL OPERATIONS'}))};
 let cell={...factions.newFaction('SECRET CELL'),partyDisposition:'Hostile',partyKnown:true};
 cell=factions.assignPresence(cell,planetPlace,'Controlling');
 cell.presences[0].known=true;
 let rival={...factions.newFaction('Known rival'),known:true,partyKnown:false,partyDisposition:'Distrustful'};
 rival=factions.assignPresence(rival,sectorPlace,'Covert');rival.presences[0].known=true;
 guild.relationships=[{factionId:cell.id,type:'Rival',notes:'SECRET RIVALRY'}];
 const factionLib={version:1,activeId:guild.id,factions:[guild,cell,rival]};
 assert.deepEqual(factions.parseFactions(factionLib),factionLib);
 assert.deepEqual(factions.assignPresence(guild,planetPlace),guild);
 assert.equal(factions.factionsInContext(factionLib,{planetId:industrialPlanet.id,sectorId:publicRegion.id}).length,3);
 assert.equal(factions.factionsInContext(factionLib,{sectorId:publicRegion.id}).length,2);
 assert.equal(factions.factionsInContext(factionLib,{planetId:industrialPlanet.id,sectorId:publicRegion.id})[0].presences.length,2);
 assert.equal(guild.power,'Galactic');assert.equal(guild.presences[0].level,'Minor');
 const places=[planetPlace,sectorPlace,otherPlace];
 let serializedFactions='';assert.ok(factions.saveFactions({setItem:(_,v)=>serializedFactions=v},factionLib));
 assert.deepEqual(factions.loadFactions({getItem:()=>serializedFactions}).library,factionLib);
 assert.ok(factions.loadFactions({getItem:()=>'{bad'}).warning);
 assert.throws(()=>factions.parseFactions({...factionLib,factions:[guild,guild]}));
 assert.throws(()=>factions.parseFactions({...factionLib,factions:[{...guild,presences:[guild.presences[0],guild.presences[0]]},cell,rival]}));
 assert.throws(()=>factions.parseFactions({...factionLib,factions:[{...guild,partyDisposition:'Unknown'},cell,rival]}));
 assert.throws(()=>factions.parseFactions({...factionLib,factions:[guild,rival]})); // dangling faction relationship
 const deleted=factions.removeFaction(factionLib,cell.id);assert.equal(deleted.factions[0].relationships.length,0);assert.equal(deleted.factions.length,2);
 assert.doesNotMatch(factions.factionText(factionLib,places,true),/SECRET|Distrustful|Influential/);
 assert.match(factions.factionText(factionLib,places,true),/Friendly/);
 const context={planetId:industrialPlanet.id,sectorId:publicRegion.id,sectorKnown:true};
 assert.doesNotMatch(factions.contextualFactionText(factionLib,context,true),/SECRET|Distrustful|Influential/);
 assert.match(factions.contextualFactionText(factionLib,context,true),/Known guild/);
 assert.match(factions.contextualFactionText(factionLib,context,false),/SECRET CELL/);
 assert.doesNotMatch(factions.contextualFactionText(factionLib,{...context,sectorKnown:false},true),/Known rival/);
 assert.doesNotMatch(planet.planetText(industrialPlanet,true,publicRegion,factionLib),/SECRET|Distrustful/);
 assert.match(planet.planetText(industrialPlanet,true,publicRegion,factionLib),/Known guild/);
 assert.match(sectorTracker.trackerText(state,true,factionLib),/Known rival/);
 assert.doesNotMatch(sectorTracker.trackerText(state,true,factionLib),/SECRET|Distrustful/);
 const factionMission=planet.operationOnPlanet(industrialPlanet,state,factionLib);
 assert.equal(factionMission.records.factions.length,3);
 const guildRecord=factionMission.records.factions.find(r=>r.sourceFactionId===guild.id);
 assert.equal(guildRecord.data.partyRelationship,'Friendly');
 assert.match(guildRecord.description,/regional presence/);
 assert.equal(op.normalizeOperation(factionMission).records.factions.find(r=>r.sourceFactionId===guild.id).data.partyRelationship,'Friendly');
 assert.doesNotMatch(op.playerExport(factionMission),/SECRET|Distrustful|Influential/);assert.match(op.playerExport(factionMission),/Friendly/);
 assert.match(op.gmExport(factionMission),/SECRET OBLIGATION/);
 const modifiedGuild={...guild,partyDisposition:'Hostile'};assert.equal(factions.factionRecord(modifiedGuild,factionLib).data.partyRelationship,'Hostile');assert.equal(guildRecord.data.partyRelationship,'Friendly');
 console.log('PASS: automatic planetary merchant defaults; faction presence, party disposition, relationships, validation, visibility-safe exports and independent operation snapshots.');
 // Route integration and TSX syntax (does not substitute for a real browser or production build).
 for(const [path,needle] of [['client/src/App.tsx','path="/faction-tracker"'],['client/src/components/Layout.tsx','href: "/faction-tracker"'],['client/src/pages/Home.tsx','href: "/faction-tracker"'],['client/src/lib/navigation.ts','"/faction-tracker"'],['client/src/lib/siteSearch.ts',"'/faction-tracker'"],['client/src/App.tsx','path="/planet-generator"'],['client/src/components/Layout.tsx','href: "/planet-generator"'],['client/src/pages/Home.tsx','href: "/planet-generator"'],['client/src/lib/navigation.ts','"/planet-generator"'],['client/src/lib/siteSearch.ts',"'/planet-generator'"],['client/src/App.tsx','path="/galactic-sector-tracker"'],['client/src/components/Layout.tsx','href: "/galactic-sector-tracker"'],['client/src/pages/Home.tsx','href: "/galactic-sector-tracker"'],['client/src/lib/navigation.ts','"/galactic-sector-tracker"'],['client/src/lib/siteSearch.ts',"'/galactic-sector-tracker'"],['client/src/App.tsx','path="/merchant-generator"'],['client/src/components/Layout.tsx','href: "/merchant-generator"'],['client/src/pages/Home.tsx','href: "/merchant-generator"'],['client/src/lib/navigation.ts','"/merchant-generator"'],['client/src/lib/siteSearch.ts',"'/merchant-generator'"]])assert.ok(readFileSync(join(root,path),'utf8').includes(needle));
 for(const path of ['client/src/pages/FactionTrackerPage.tsx','client/src/components/operation-planner/records.tsx','client/src/components/FactionPresencePanel.tsx','client/src/pages/PlanetGeneratorPage.tsx','client/src/pages/MerchantGeneratorPage.tsx','client/src/pages/GalacticSectorTrackerPage.tsx','client/src/pages/OperationPlannerPage.tsx','client/src/pages/ItemsPage.tsx','client/src/App.tsx']){const code=readFileSync(join(root,path),'utf8');const res=ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX},reportDiagnostics:true,fileName:path});assert.equal(res.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);}
 // Exercise actual page and row controls with hook mocks, not a real browser.
 const values=[];let cursor=0,effects=[];const store=new Map();let copied='',searchString='',lastNavigation='';
 const react={useState(initial){const i=cursor++;if(!(i in values))values[i]=typeof initial==='function'?initial():initial;return [values[i],v=>values[i]=typeof v==='function'?v(values[i]):v];},useRef(initial){const i=cursor++;if(!(i in values))values[i]={current:initial};return values[i];},useEffect(cb){effects.push(cb);}};
 const jsx=(type,props)=>({type,props:props??{}});const imports={'react':react,'react/jsx-runtime':{jsx,jsxs:jsx,Fragment:Symbol('fragment')},'wouter':{Link:'Link',useSearch:()=>searchString,useLocation:()=>['/merchant-generator',(path,opts)=>{lastNavigation=path;assert.equal(opts.replace,true);searchString='';}]},'@/components/SitePrimitives':{PageHeader:'PageHeader'},'@/lib/merchantGenerator':g,'@/lib/merchantPersistence':p,'@/lib/sectorTracker':sectorTracker,'@/lib/planetGenerator':planet,'@/lib/planetLawsServices':require(join(temp,'planetLawsServices.js')),'@/components/PlanetLawsServicesPanel':{PlanetLawsServicesPanel:'PlanetLawsServicesPanel'},'@/lib/factionTracker':{...factions,readFactions:()=>factions.loadFactions({getItem:k=>store.get(k)??null})},'@/components/FactionPresencePanel':{FactionPresencePanel:'FactionPresencePanel'},'@/components/ui/tooltip':{Tooltip:'Tooltip',TooltipTrigger:'TooltipTrigger',TooltipContent:'TooltipContent'},'@/lib/environmentalHazards':require(join(temp,'environmentalHazards.js')),'./merchant-generator.css':{}};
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
 // The procurement panel has no hooks: exercise its explicit controls and fields.
 const procurementTree=()=>{const panel=find(n=>typeof n.type==='function'&&n.type.name==='ProcurementPanel');return panel.type(panel.props);};
 if(active().procurement){nodes(procurementTree()).find(n=>n.type==='button'&&text(n)==='Remove opportunity').props.onClick();render();}
 nodes(procurementTree()).find(n=>n.type==='button'&&text(n)==='Generate opportunity').props.onClick();render();assert.ok(active().procurement);
 nodes(procurementTree()).find(n=>n.props['aria-label']==='Offer').props.onChange({target:{value:'Custom offer'}});render();assert.equal(active().procurement.offer,'Custom offer');
 nodes(procurementTree()).find(n=>n.type==='input'&&n.props.type==='checkbox').props.onChange({target:{checked:true}});render();
 assert.ok(active().procurement.locked);
 assert.ok(nodes(procurementTree()).find(n=>n.type==='button'&&text(n)==='Regenerate opportunity').props.disabled);
 click('Generate all unlocked lists');assert.equal(active().procurement.offer,'Custom offer');
 click('Duplicate');assert.equal(libNow().merchants.length,2);click('New');assert.equal(libNow().merchants.length,3);click('Delete');assert.equal(libNow().merchants.length,2);
 await find(n=>n.type==='button'&&text(n)==='Copy for VTT').props.onClick();render();assert.match(copied,/SELLING TO PLAYERS/);
 const file=find(n=>n.type==='input'&&n.props.type==='file');file.props.onChange({target:{files:[{size:20,text:async()=>'{bad'}],value:'x'}});await Promise.resolve();await Promise.resolve();render();assert.equal(libNow().merchants.length,2);
 file.props.onChange({target:{files:[{size:100,text:async()=>JSON.stringify(libNow())}],value:'x'}});await Promise.resolve();await Promise.resolve();render();assert.equal(libNow().merchants.length,4);
 // The merchant's sector selector applies only defaults, not inventory.
 const contextComponent=find(n=>typeof n.type==='function'&&n.type.name==='SectorContext'),contextCursor=cursor;
 let contextTree=contextComponent.type(contextComponent.props);
 const sectorSelect=nodes(contextTree).find(n=>n.type==='select');
 assert.ok(sectorSelect);sectorSelect.props.onChange({target:{value:'core-worlds'}});cursor=contextCursor;
 contextTree=contextComponent.type(contextComponent.props);
 const oldLines=JSON.stringify([active().selling,active().buying,active().orders]);
 nodes(contextTree).find(n=>n.type==='button'&&text(n)==='Apply / refresh sector').props.onClick();render();
 assert.equal(active().config.regionalMarket.sectorId,'core-worlds');assert.equal(JSON.stringify([active().selling,active().buying,active().orders]),oldLines);
 // Opening a planet link auto-creates exactly one new merchant and consumes the query.
 const beforeLink=libNow();store.set(planet.PLANET_STORAGE_KEY,JSON.stringify({version:1,activeId:industrialPlanet.id,planets:[industrialPlanet]}));
 store.set(sectorTracker.SECTOR_STORAGE_KEY,JSON.stringify(state));
 searchString='?planet='+encodeURIComponent(industrialPlanet.id);render();render();
 assert.equal(libNow().merchants.length,beforeLink.merchants.length+1);
 assert.equal(active().config.location,industrialPlanet.location);assert.equal(active().config.planetMarket.planetId,industrialPlanet.id);
 assert.equal(active().config.circumstance,industrialPlanet.economy);assert.equal(lastNavigation,'/merchant-generator');assert.equal(searchString,'');
 assert.deepEqual(libNow().merchants.slice(0,beforeLink.merchants.length),beforeLink.merchants);
 render();assert.equal(libNow().merchants.length,beforeLink.merchants.length+1);
 values.length=0;render();assert.equal(libNow().merchants.length,beforeLink.merchants.length+1);
 store.delete(planet.PLANET_STORAGE_KEY);store.delete(sectorTracker.SECTOR_STORAGE_KEY);
 // Exercise the sector overview and save/export controls with the same hook mocks.
 values.length=0;cursor=0;effects=[];
 const sectorModule={exports:{}},sectorImports={...imports,'./sector-tracker.css':{}};
 const sectorCode=ts.transpileModule(readFileSync(join(root,'client/src/pages/GalacticSectorTrackerPage.tsx'),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 new Function('require','module','exports','window','navigator',sectorCode)(id=>{assert.ok(id in sectorImports,id);return sectorImports[id];},sectorModule,sectorModule.exports,{localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},confirm:()=>true},{clipboard:{writeText:async v=>{copied=v;}}});
 function renderSectors(){cursor=0;effects=[];tree=sectorModule.exports.default();effects.forEach(f=>f());}
 const clickSector=label=>{find(n=>n.type==='button'&&text(n)===label).props.onClick();renderSectors();};
 const savedSectors=()=>sectorTracker.parseTracker(JSON.parse(store.get(sectorTracker.SECTOR_STORAGE_KEY)));
 renderSectors();assert.equal(savedSectors().sectors.length,15);
 clickSector('Add region');assert.equal(savedSectors().sectors.length,16);
 clickSector('Split region');assert.equal(savedSectors().sectors.length,17);
 clickSector('Delete region');assert.equal(savedSectors().sectors.length,16);
 clickSector('Add event');assert.equal(savedSectors().sectors.find(s=>s.id===savedSectors().activeId).events.length,1);
 await find(n=>n.type==='button'&&text(n)==='Copy player briefing').props.onClick();renderSectors();assert.match(copied,/PLAYER INFORMATION/);assert.doesNotMatch(copied,/New event/);
 values.length=0;cursor=0;effects=[];
 const planetModule={exports:{}};
 const planetCode=ts.transpileModule(readFileSync(join(root,'client/src/pages/PlanetGeneratorPage.tsx'),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 new Function('require','module','exports','window','navigator',planetCode)(id=>{assert.ok(id in sectorImports,id);return sectorImports[id];},planetModule,planetModule.exports,{localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},confirm:()=>true},{clipboard:{writeText:async v=>{copied=v;}}});
 function renderPlanets(){cursor=0;effects=[];tree=planetModule.exports.default();effects.forEach(f=>f());}
 const clickPlanet=label=>{find(n=>n.type==='button'&&text(n)===label).props.onClick();renderPlanets();};
 const savedPlanets=()=>planet.parsePlanets(JSON.parse(store.get(planet.PLANET_STORAGE_KEY)));
 renderPlanets();assert.equal(savedPlanets().planets.length,0);
 clickPlanet('Generate new planet');assert.equal(savedPlanets().planets.length,1);
 const firstName=savedPlanets().planets[0].name;clickPlanet('Reroll name only');assert.notEqual(savedPlanets().planets[0].name,firstName);
 clickPlanet('Add location');assert.ok(savedPlanets().planets[0].pois.some(x=>x.name==='New location'));
 clickPlanet('Add event');assert.ok(savedPlanets().planets[0].events.some(x=>x.name==='New event'));
 await find(n=>n.type==='button'&&text(n)==='Copy player briefing').props.onClick();renderPlanets();assert.doesNotMatch(copied,/New event|New location/);
 const hazardNode=find(n=>typeof n.type==='function'&&n.type.name==='HazardPreview');
 const renderedHazard=hazardNode.type(hazardNode.props),hazard=planet.hazardFor(hazardNode.props.id);
 assert.ok(text(renderedHazard).includes(hazard.effect));assert.ok(text(renderedHazard).includes(hazard.protection));
 clickPlanet('Laws & Services');
 const panelModule={exports:{}};
 const panelCode=ts.transpileModule(readFileSync(join(root,'client/src/components/PlanetLawsServicesPanel.tsx'),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 new Function('require','module','exports','window',panelCode)(id=>{assert.ok(id in sectorImports,id);return sectorImports[id];},panelModule,panelModule.exports,{confirm:()=>true});
 const renderPanel=()=>{const node=find(n=>n.type==='PlanetLawsServicesPanel');return panelModule.exports.PlanetLawsServicesPanel(node.props);};
 const addFacility=()=>nodes(renderPanel()).find(n=>n.type==='button'&&text(n)==='Add facility').props.onClick();
 const beforeFacility=savedPlanets().planets[0].facilities.length;
 addFacility();renderPlanets();assert.equal(savedPlanets().planets[0].facilities.length,beforeFacility+1);
 const beforeLaws=JSON.stringify(savedPlanets().planets[0].laws);
 nodes(renderPanel()).find(n=>n.type==='button'&&text(n)==='Regenerate services').props.onClick();renderPlanets();assert.equal(JSON.stringify(savedPlanets().planets[0].laws),beforeLaws);
 clickPlanet('Overview');
 clickPlanet('Delete planet');assert.equal(savedPlanets().planets.length,0);
 // Exercise faction creation, assignment, disposition and player exports via page controls.
 values.length=0;cursor=0;effects=[];
 const factionModule={exports:{}};
 const factionCode=ts.transpileModule(readFileSync(join(root,'client/src/pages/FactionTrackerPage.tsx'),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 new Function('require','module','exports','window','navigator',factionCode)(id=>{assert.ok(id in sectorImports,id);return sectorImports[id];},factionModule,factionModule.exports,{localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},confirm:()=>true},{clipboard:{writeText:async v=>{copied=v;}}});
 const linkSector=savedSectors().sectors.find(s=>s.id===industrialPlanet.sectorId);
 const otherSector=savedSectors().sectors.find(s=>s.id!==industrialPlanet.sectorId);
 assert.ok(linkSector&&otherSector);
 const sameSectorPlanet=planet.generatePlanet({archetype:'Frozen',sector:linkSector});
 const otherSectorPlanet=planet.generatePlanet({archetype:'Temperate',sector:otherSector});
 const unassignedPlanet=planet.generatePlanet({archetype:'Desert'});
 store.set(planet.PLANET_STORAGE_KEY,JSON.stringify({version:1,activeId:industrialPlanet.id,planets:[industrialPlanet,sameSectorPlanet,otherSectorPlanet,unassignedPlanet]}));
 searchString='?planet='+industrialPlanet.id;
 function renderFactions(){cursor=0;effects=[];tree=factionModule.exports.default();effects.forEach(f=>f());}
 const savedFactions=()=>factions.parseFactions(JSON.parse(store.get(factions.FACTION_STORAGE_KEY)));
 renderFactions();find(n=>n.type==='button'&&text(n)==='New faction in '+industrialPlanet.name).props.onClick();renderFactions();
 assert.equal(savedFactions().factions.length,1);assert.equal(savedFactions().factions[0].presences[0].placeId,industrialPlanet.id);
 const sectorControl=()=>find(n=>n.props['aria-label']==='Assignment sector');
 const planetControl=()=>find(n=>n.props['aria-label']==='Assignment planet');
 const planetOptions=()=>nodes(planetControl()).filter(n=>n.type==='option').map(n=>n.props.value);
 assert.equal(sectorControl().props.value,'sector:'+linkSector.id);assert.equal(planetControl().props.value,industrialPlanet.id);
 assert.deepEqual(planetOptions(),['',industrialPlanet.id,sameSectorPlanet.id]);
 // Clearing the link allows manual selection without the test mock rerunning its query effect.
 searchString='';renderFactions();
 sectorControl().props.onChange({target:{value:'sector:'+otherSector.id}});renderFactions();
 assert.equal(planetControl().props.value,'');assert.deepEqual(planetOptions(),['',otherSectorPlanet.id]);
 planetControl().props.onChange({target:{value:otherSectorPlanet.id}});renderFactions();
 find(n=>n.type==='button'&&text(n)==='Assign presence').props.onClick();renderFactions();
 assert.ok(savedFactions().factions[0].presences.some(p=>p.kind==='planet'&&p.placeId===otherSectorPlanet.id));
 sectorControl().props.onChange({target:{value:'sector:'+linkSector.id}});renderFactions();
 assert.equal(planetControl().props.value,'');
 find(n=>n.type==='button'&&text(n)==='Assign presence').props.onClick();renderFactions();
 assert.ok(savedFactions().factions[0].presences.some(p=>p.kind==='sector'&&p.placeId===linkSector.id));
 sectorControl().props.onChange({target:{value:'unassigned-planets'}});renderFactions();
 assert.deepEqual(planetOptions(),['',unassignedPlanet.id]);assert.ok(find(n=>n.type==='button'&&text(n)==='Assign presence').props.disabled);
 sectorControl().props.onChange({target:{value:''}});renderFactions();
 assert.ok(!nodes(tree).some(n=>n.props['aria-label']==='Assignment planet'));

 find(n=>n.props.label==='Current disposition').props.onChange('Allied');renderFactions();assert.equal(savedFactions().factions[0].partyDisposition,'Allied');
 await find(n=>n.type==='button'&&text(n)==='Copy player briefing').props.onClick();renderFactions();assert.doesNotMatch(copied,/New faction|Allied/);
 find(n=>n.props.label==='Faction known to players').props.onChange(true);renderFactions();
 find(n=>n.props.label==='Party knows the faction\'s true disposition').props.onChange(true);renderFactions();
 await find(n=>n.type==='button'&&text(n)==='Copy player briefing').props.onClick();renderFactions();assert.match(copied,/Allied/);
 find(n=>n.type==='button'&&text(n)==='Delete faction').props.onClick();renderFactions();assert.equal(savedFactions().factions.length,0);
 console.log('PASS: mocked faction page creation, assignment, disposition, visibility, exports and deletion.');
 console.log('PASS: mocked planet page generation, name reroll, editable locations and events, public copy and deletion.');
 console.log('PASS: mocked sector tracker creation, split, deletion, event creation, player copy and merchant sector application.');
 console.log('PASS: mocked merchant page generation, context editing, lock, duplication, deletion, clipboard and valid/invalid JSON import.');
 console.log(`PASS: ${catalogue.length} canonical sale entries, ${count} context combinations, ${exceptionalOrders} exceptional special orders, ${exceptionalStock} exceptional stock entries; ${empty} valid empty-stock contexts.`);
 console.log(`PASS: ${opportunities}/500 matched ore trade routes, mean gross profit ${Math.round(net/opportunities)} cr when matched. Locked stock, independent regeneration, anti-buyback, backup validation, route wiring and TSX syntax passed.`);
}finally{rmSync(temp,{recursive:true,force:true});}
