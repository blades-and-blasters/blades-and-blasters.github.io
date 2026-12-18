import assert from 'node:assert/strict';
import {checkWorkshopUI} from './character-workshop-ui-check.mjs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { runInNewContext } from 'node:vm';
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
  compile(['gameData.ts', 'equipmentConfiguration.ts', 'siteSearch.ts', 'operationPlanner.ts', 'operationPlannerPersistence.ts', 'pregeneratedCharacters.ts', 'characterWorkshop.ts', 'characterWorkshopPersistence.ts'].map(f => join(source, f)), out);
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
  const hazardData=require(join(out,'environmentalHazards.js'));
  const modsById=new Map(data.armorModifications.map(m=>[m.id,m]));
  assert.equal(modsById.size,32);
  assert.ok(!modsById.has('compression-frame'));
  for(const [id,slots,cost] of [['powered-servomotors',4,8000],['grounding-circuit',3,6000],['blast-dampeners',4,20000],['cortosis-plating',4,15000],['load-distribution',2,5000],['airtight-seals',3,10000],['volatile-plating',3,8000],['kinetic-actuators',1,3000],['impact-transfer-system',3,10000]]){assert.equal(modsById.get(id).slots,slots,id);assert.equal(modsById.get(id).cost,cost,id);}
  assert.equal(modsById.get('load-distribution').name,'Adaptive Suspension');
  assert.match(modsById.get('reactive-plating').description,/stacking Resistance 2.*start of your next turn/);
  assert.match(modsById.get('grounding-circuit').description,/Jammed.*Stunned/);
  assert.equal(data.fightingStyles.find(s=>s.id==='gadgeteer').name,'Combined Arsenal');
  assert.equal(hazardData.environmentalHazards.length,69);
  assert.equal(new Set(hazardData.environmentalHazards.map(h=>h.id)).size,69);
  assert.equal(hazardData.environmentalHazards.filter(h=>h.layer==='Strategic').length,39);
  for(const id of ['thin-ice','flash-floods','extreme-noise','fuel-spills','exposed-power-conduits','electrified-water','coolant-leaks','industrial-machinery','structural-collapse','dense-crowds','magnetic-fields','gravity-fluctuations','hallucinogenic-spores','explosive-flora'])assert.equal(hazardData.environmentalHazards.find(h=>h.id===id)?.layer,'Tactical');
  assert.equal(hazardData.environmentalHazards.find(h=>h.id==='dark-side-corruption')?.layer,'Strategic');
  assert.deepEqual(hazardData.exposureLevels.map(x=>x.dc),[10,13,16]);
  const search = require(join(out, 'siteSearch.js'));
  for(const h of hazardData.environmentalHazards)assert.ok(search.searchSite(h.name).some(e=>e.href===`/environmental-hazards#hazard-${h.id}`),h.name);
  // v0.3.66: strategic vehicle hazards and deployable expedition shelter.
  const lodging=data.speederModules.find(m=>m.id==='deployable-lodging');
  assert.deepEqual([lodging.slots,lodging.cost,lodging.repeatable,data.speederLodgingCapacity],[4,25000,false,6]);
  assert.match(lodging.description,/all environmental hazards/);
  assert.match(lodging.description,/Enemy actions.*unchanged/);
  assert.match(lodging.description,/Does not provide Supplies/);
  for(const [id,name] of [['extreme-cold','Severe Cold'],['extreme-heat','Severe Heat']]){
    assert.equal(hazardData.environmentalHazards.find(h=>h.id===id).name,name);
    assert.ok(search.searchSite(id.replace('-', ' ')).some(e=>e.href===`/environmental-hazards#hazard-${id}`));
  }
  const expectedVehicleDCs={'extreme-winds':[15,15],'sandstorm':[13,15],'volcanic-ash':[15,17],'blizzard':[15,17],'mud-and-swampland':[15,18],'deep-forest':[15,20],'mountainous-terrain':[15,18],'rubble-and-debris':[13,15],'dense-urban-ruins':[15,18]};
  assert.equal(hazardData.vehicleHazardRows.length,9);
  for(const row of hazardData.vehicleHazardRows){
    const hazard=hazardData.environmentalHazards.find(h=>h.id===row.hazardId);
    assert.equal(hazard.layer,'Strategic');assert.equal(hazard.name,row.name);
    assert.deepEqual([row.speeder,row.starship].map(text=>Number(text.match(/DC (\d+)/)[1])),expectedVehicleDCs[row.hazardId]);
    assert.ok(search.searchSite(row.name+' Piloting').some(e=>e.href===`/environmental-hazards#vehicle-hazard-${row.hazardId}`));
  }
  for(const [,names] of hazardData.planetaryProfiles)for(const name of names.split(', '))assert.ok(hazardData.environmentalHazards.some(h=>h.name===name),name);
  const vehicleConfig=require(join(out,'equipmentConfiguration.js'));
  for(const baseId of ['speeder-bike','swoop-bike','landspeeder','cargo-speeder']){
    const config=vehicleConfig.newConfiguration('speeder',baseId);config.additions=[{id:'deployable-lodging'}];
    const compatible=['landspeeder','cargo-speeder'].includes(baseId);
    assert.equal(vehicleConfig.isUpgradeCompatibleWithBase(config,'deployable-lodging'),compatible);
    const result=vehicleConfig.calculateConfiguration(config);
    assert.equal(result.used,4);assert.equal(result.parts,25000);assert.equal(result.errors.length===0,compatible);
    assert.equal(new Map(result.stats).get('Deployed lodging capacity'),6);
    config.additions.push({id:'deployable-lodging'});assert.ok(vehicleConfig.calculateConfiguration(config).errors.some(e=>e.includes('only be installed once')));
  }
  const refs=require(join(out,'quickReference.js'));
  assert.equal(refs.referenceScanRows['vehicle-travel-landing'].length,9);
  assert.match(refs.playerQuickReference.find(g=>g.title==='Environmental Hazards').sections.find(s=>s.id==='environmental-exposure').body,/Deployable Lodging/);
  console.log('PASS: Expedition shelter, vehicle hazard DCs, backwards-compatible temperature IDs, search, profiles and references.');
  assert.ok(search.searchSite('Load Distribution').some(e=>e.title==='Adaptive Suspension'));
  assert.ok(search.searchSite('Gadgeteer').some(e=>e.title==='Combined Arsenal'));
  assert.ok(!search.searchEntries.some(e=>e.href.startsWith('/glossary')));
  const app=readFileSync(join(root,'client/src/App.tsx'),'utf8');assert.match(app,/path="\/environmental-hazards"/);assert.doesNotMatch(app,/component=\{GlossaryPage\}/);
  const shipsPage=readFileSync(join(root,'client/src/pages/ShipsPage.tsx'),'utf8');assert.ok(shipsPage.indexOf('id="systems-criticals"')<shipsPage.indexOf('id="crew-actions"'));
  const speedersPage=readFileSync(join(root,'client/src/pages/SpeedersPage.tsx'),'utf8');assert.ok(speedersPage.indexOf('id="speeder-rules"')<speedersPage.indexOf('id="speeder-modules"'));
  console.log('PASS: v0.3.63 armor/style changes, hazard counts and classification, hazard search, legacy aliases and vehicle section order.');
  assert.ok(search.searchSite('cover').length);
  assert.equal(new Set(search.searchEntries.map(e => e.id)).size, search.searchEntries.length);
  // v0.3.52: compact item expansion, stable IDs, healing economy and canonical links.
  const byItem = id => data.items.find(item => item.id === id);
  assert.equal(data.items.length,93);
  assert.equal(new Set(data.items.map(i=>i.id)).size,93);
  assert.ok(data.items.every(i=>Number.isSafeInteger(i.price)&&i.price>0&&i.description.length>0));
  assert.deepEqual(data.items.filter(i=>i.category==='Medical').map(i=>[i.id,i.price]),[['bacta-patch',250],['bacta-autoinjector',750],['stim-injector',1500],['medical-kit',500]]);
  assert.match(byItem('bacta-patch').description,/Bonus Action.*2d4\+2 HP.*Single-use/);
  assert.match(byItem('bacta-autoinjector').description,/as an Action|As an Action/);
  assert.match(byItem('bacta-autoinjector').description,/4d4\+4 HP/);
  assert.match(byItem('stim-injector').description,/following four turns.*1d6 damage.*do not stack/);
  assert.equal(byItem('portable-holoprojector').price,1000);
  assert.equal(byItem('commlink').price,500);
  assert.match(byItem('concussion-grenade').description,/2d4 damage.*pushes them 10ft/);
  assert.match(byItem('smoke-grenade').description,/start of your second turn/);
  assert.match(byItem('incendiary-grenade').description,/starts its turn.*first time on a turn.*no more than once per turn/);
  assert.match(byItem('flash-grenade').description,/DC 13 Constitution.*Disoriented/);
  assert.match(byItem('portable-barricade').description,/Light Cover.*threshold of 20/);
  assert.match(byItem('emergency-power-cell').description,/Cannot replenish class resources, Shields or Gadget uses/);
  assert.equal(data.items.filter(i=>i.category==='Grenade').length,8);
  assert.ok(data.items.filter(i=>i.category==='Grenade').every(i=>i.description.includes('within 30ft')&&i.description.includes('Single-use')));
  for (const [id,name,alias] of [['forgery-kit','Disguise Kit','Forgery Kit'],['nvgs','Night Vision Goggles','NVGs'],['firestarter','Igniter','Firestarter'],['handcuffs','Binders','Handcuffs'],['goggles','Protective Goggles','Goggles']]) {
    assert.equal(byItem(id).name,name);
    assert.ok(search.searchEntries.some(e=>e.category==='Items'&&e.href===`/items?item=${id}`&&e.keywords.includes(alias)));
  }
  for(const item of data.items) assert.ok(search.searchEntries.some(e=>e.category==='Items'&&e.href===`/items?item=${item.id}`&&e.title===item.name));
  assert.ok(!data.items.some(i=>i.id==='bacta-canister'||data.gadgets.some(g=>g.id===i.id)));
  for (const file of ['client/src/pages/CharacterCreationPage.tsx','client/src/lib/pregeneratedCharacters.ts','client/public/pregens/level5-pregens.md','client/src/lib/game-data/enemies.ts']) assert.doesNotMatch(readFileSync(join(root,file),'utf8'),/Forgery Kit|Handcuffs/);
  console.log('PASS: 93-item catalogue, stable names and prices, grenade rules, healing limits, renamed references and item search links.');
  // Consolidated reference surfaces must consume the same source definitions.
  const rules = require(join(out, 'ruleSections.js'));
  const references = require(join(out, 'quickReference.js'));
  const glossary = require(join(out, 'glossary.js')).glossary;
  const {splitRuleText} = require(join(out,'glossary.js'));
  const linked = text => splitRuleText(text).filter(p=>p.entry).map(p=>p.entry.id);
  const checks = [
    ['Establish a cover identity and use Light Cover.', ['light-cover']],
    ['Cover an extraction route. Frontal mounts cover 90°.', ['frontal']],
    ['Cover story, cover fire, cover identities.', []],
    ['Behind cover, ignore Heavy Cover and Total Cover.', ['cover','heavy-cover','total-cover']],
    ['Half Cover or Three-Quarters Cover or Full Cover.', ['light-cover','heavy-cover','total-cover']],
    ['Light Cover, Light Cover, Heavy Cover.\n\nLight Cover.', ['light-cover','heavy-cover','light-cover']],
    ['Bonus Action, Free Action, Extra Attack.', ['bonus-action','free-action','extra-attack']],
    ['Death saving throws, then saving throws.', ['death-saving-throw','saving-throw']],
    ['Loading cargo, a clumsy leap, a versatile soldier, an Imperial officer.', []],
    ['Clumsy Leap. Jetpack Charge. Overwatch.', []],
    ['Loading, High Recoil, Blast, Spread Shot.', ['loading','high-recoil','blast','spread-shot']],
    ['Equip Jetpack and Flamethrower. Use Bodyguard.', ['jetpack','flamethrower','bodyguard']],
    ['Use a jetpack or a flamethrower as a bodyguard.', []],
    ['Overwatch (Sniper) and Suppressor (Fighting Style).', ['overwatch-sniper','suppressor-fighting-style']],
    ['Concentrating, Dash, Disengage, ASI.', ['concentration','dash','disengage','ability-score-improvement']],
  ];
  for(const [text,expected] of checks){assert.deepEqual(linked(text),expected,text);assert.equal(splitRuleText(text).map(p=>p.text).join(''),text);}
  // Environmental prose must never resolve to the combat Exposure rule.
  const envParts = text => splitRuleText(text,"environmental");
  const envIds = text => envParts(text).filter(p=>p.entry).map(p=>p.entry.id);
  assert.deepEqual(linked("Line of Sight and Exposure rules."),["line-of-sight","exposure"]);
  assert.deepEqual(linked("Risk of exposure while outside."),[]);
  assert.deepEqual(linked("prolonged exposure effects"),["environmental-exposure"]);
  assert.deepEqual(envIds("Severe cold exposure. Difficult Terrain. Prone."),["environmental-exposure","difficult-terrain","prone"]);
  assert.deepEqual(envIds("On exposure, DC 13 Dexterity save or become Frozen."),["frozen"]);
  assert.deepEqual(envIds("A Jetpack and Flamethrower near the site."),[]);
  const envDefinition=envParts("Severe exposure.").find(p=>p.entry).entry;
  assert.equal(envDefinition.href,"/environmental-hazards#exposure");
  for(const e of hazardData.exposureLevels)assert.ok(envDefinition.definition.includes(`${e.severity}: CON DC ${e.dc} every ${e.interval}`));
  assert.match(envDefinition.definition,/Exhaustion/);
  for(const text of [...hazardData.environmentalRules,...hazardData.environmentalHazards.flatMap(h=>[h.effect,h.protection]),...hazardData.vehicleHazardRules,...hazardData.vehicleHazardRows.flatMap(h=>[h.speeder,h.starship]),...data.armorModifications.map(m=>m.description),...data.items.map(m=>m.description)]){
    const parts=envParts(text);
    assert.equal(parts.map(p=>p.text).join(""),text);
    assert.ok(!parts.some(p=>p.entry?.id==="exposure"),text);
  }
  const hazardPage=readFileSync(join(root,"client/src/pages/EnvironmentalHazardsPage.tsx"),"utf8");
  assert.ok([...hazardPage.matchAll(/<InlineRuleText[^>]*>/g)].every(m=>m[0].includes('context="environmental"')));
  console.log("PASS: Environmental Exposure disambiguation, restricted hazard matching and exact text preservation.");
  for(const [alias,id] of [['Half Cover','light-cover'],['Three-Quarters Cover','heavy-cover'],['Full Cover','total-cover']]) assert.ok(search.searchSite(alias).some(e=>e.href===`/rules#cover`),alias);
  assert.match(rules.combatRule('cover'),/Light Cover provides \+2 to AC and saving throws against area effects/);
  assert.match(rules.combatRule('cover'),/Heavy Cover provides \+4 to AC and saving throws against area effects/);
  assert.match(rules.combatRule('cover'),/Total Cover completely obstructs line of sight; apply the normal Line of Sight and Exposure rules/);
  const knight=data.classes.find(c=>c.id==='jedi-knight');const trooper=data.classes.find(c=>c.id==='trooper');
  assert.match(knight.features.find(f=>f.level===7&&f.name==='Adaptive Stance').description,/Short Rest.*replace.*Lightsaber Stance/);
  assert.match(trooper.features.find(f=>f.name==='Tricks of the Trade'&&f.level===7).description,/Gain 3 Gadget Slots and a Gadget Inventory of 3.*Short Rest.*replace.*Fighting Style/);
  assert.match(data.lightsaberStances.find(s=>s.name==='Makashi').description,/\+2.*does not stack with itself/);
  assert.ok(data.fightingStyles.every(s=>s.availableTo.every(c=>['Trooper','Bounty Hunter'].includes(c))));
  const walkText=x=>typeof x==='string'?[x]:x&&typeof x==='object'?Object.values(x).flatMap(walkText):[];
  for(const [key,value] of Object.entries(data)) if(key!=='changelog') for(const text of walkText(value)) {
    assert.doesNotMatch(text,/\b(?:half[- ]cover|three[- ]quarters?[- ]cover|3\/4(?:ths?)? cover|full cover)\b/i,key);
    assert.equal(splitRuleText(text).map(p=>p.text).join(''),text,key);
  }
  console.log('PASS: v0.3.55 style progression, cover terminology, glossary aliases, contextual matching and text preservation across canonical game data.');

  const player = references.playerQuickReference.flatMap(g => g.sections);
  for(const grenade of data.items.filter(i=>i.category==='Grenade')) assert.ok(player.find(s=>s.id==='grenades-items').body.includes(grenade.description));
  const gm = references.gmQuickReference.flatMap(g => g.sections);
  assert.equal(gm.find(s => s.id === 'environmental-destruction').body, rules.combatRule('environmental-destruction'));
  assert.equal(glossary.find(g => g.id === 'environmental-destruction').definition, rules.combatRule('environmental-destruction'));
  for (const condition of rules.conditionDefinitions) {
    assert.ok(player.find(s => s.id === 'conditions').body.includes(condition.description));
    assert.equal(glossary.find(g => g.term === condition.name).definition, condition.description);
  }
  // v0.3.43: mental conditions and ability-specific critical failures.
  assert.equal(data.conditions.length, 15);
  const disoriented = data.conditions.find(c => c.name === 'Disoriented');
  assert.ok(disoriented.description.includes('either move willingly or take an Action'));
  assert.ok(disoriented.description.includes('cannot take Bonus Actions or Reactions'));
  assert.ok(disoriented.description.includes('Forced movement is unaffected'));
  assert.ok(!data.conditions.some(c => /^(Confused|Mindbroken)$/.test(c.name)));
  assert.ok(search.searchEntries.some(e => e.category === 'Conditions' && e.href === '/rules#condition-disoriented'));
  assert.ok(!glossary.some(g => /^(Confused|Mindbroken)$/.test(g.term)));
  const mental = id => data.forceAbilities.find(a => a.id === id).description;
  assert.match(mental('mind-probe'), /incomplete fragments of it and cannot attempt to Mind Probe them again for one day/);
  assert.match(mental('dominate-will'), /does not receive another saving throw until it takes damage/);
  assert.match(mental('viral-madness'), /becomes Disoriented/);
  const shadow = data.classes.flatMap(c => c.subclasses).find(s => s.id === 'shadow');
  const focus = shadow.features.find(f => f.name === 'Focus Abilities').description;
  const pregen = require(join(out, 'pregeneratedCharacters.js')).pregeneratedCharacters.find(c => c.id === 'shadow');
  const pregenText = pregen.sections.flatMap(s => s.lines).join('\n');
  const markdownPregen = readFileSync(join(root, 'client/public/pregens/level5-pregens.md'), 'utf8');
  for (const text of [focus, pregenText, markdownPregen]) {
    assert.ok(text.includes('the target also loses its memories from the 15 minutes immediately preceding the normal memory alteration window'));
    assert.ok(text.includes('they become Disoriented for three turns'));
    assert.doesNotMatch(text, /\b(?:Confused|Mindbroken)\b/);
  }
  assert.match(data.enemyTraits.find(t => t.id === 'unrelenting').description, /After losing a turn to Stunned,/);
  for (const name of ['classes','force-abilities','enemies','guides','rules']) {
    assert.doesNotMatch(readFileSync(join(source, 'game-data', name + '.ts'), 'utf8'), /\b(?:Confused|Mindbroken)\b/);
  }
  for (const property of data.weaponProperties) assert.ok(player.find(s => s.id === 'weapon-properties').body.includes(property.description));
  for (const trait of data.enemyTraits) assert.ok(gm.find(s => s.id === 'enemy-traits').body.includes(trait.description));
  assert.equal(rules.skillsByAbility.flatMap(g => g.skills).length, data.skills.length);
  const talentEntries = search.searchEntries.filter(e => e.category === 'Talents');
  assert.equal(talentEntries.length, data.talentTrees.reduce((n,t)=>n+t.tiers.reduce((m,tier)=>m+tier.options.length,0),0));
  for (const t of talentEntries) assert.match(t.href, /^\/classes\/[^/]+\/[^/?]+\?view=talents&talent=/);
  assert.ok(search.searchEntries.filter(e=>e.category==='GM Quick Reference').every(e=>e.href.startsWith('/quick-reference?audience=gm#')));
  // v0.3.45: beasts use shared canonical data and references.
  const beasts=data.enemies.filter(e=>e.faction==='Beasts');
  assert.deepEqual(Object.fromEntries(beasts.map(e=>[e.id,e.encounterPoints])),{'womp-rat':5,gorger:12,nydak:35,mogu:55,skriton:120,wampa:65,vornskyr:60,gundark:140,rancor:220});
  const beastTrait=data.enemyTraits.find(t=>t.id==='beast');
  assert.ok(beastTrait.description.includes('losing 2 AC and gaining +2 to attack rolls and damage rolls'));
  assert.ok(beasts.every(e=>e.traits.includes('Beast')));
  for(const e of beasts) assert.ok(search.searchEntries.some(x=>x.href===`/enemies?enemy=${e.id}` && x.category==='Enemies'));
  assert.ok(beasts.find(e=>e.id==='gorger').actions.some(a=>a.name==='Leap Preparation' && a.type==='bonus'));
  assert.match(beasts.find(e=>e.id==='mogu').actions.find(a=>a.name==='Grab').description,/cumulative 30 damage/);
  assert.match(beasts.find(e=>e.id==='rancor').actions.find(a=>a.name==='Extra Attack').description,/replace one of these attacks/);
  assert.match(beasts.find(e=>e.id==='vornskyr').actions.find(a=>a.name==='Interrupt').description,/all activated abilities/);
  // v0.3.47: final Security Forces values and canonical reference integration.
  const security=data.enemies.filter(e=>e.faction==='Security Forces');
  assert.deepEqual(Object.fromEntries(security.map(e=>[e.id,e.encounterPoints])),{'security-guard':20,'patrol-droid':20,'riot-officer':30,'detention-officer':30,'security-technician':35,'suppressor':50,'automated-security-turret':75,'security-enforcer-droid':90,'rapid-response-officer':110,'security-marshal':150});
  assert.ok(security.every(e=>e.traits.includes('Overwatch')));
  assert.equal(new Set(data.enemies.map(e=>e.id)).size,data.enemies.length);
  const overwatch=data.enemyTraits.find(t=>t.id==='overwatch');
  assert.match(overwatch.description,/first completed stationary turn/);
  assert.match(overwatch.description,/within 30ft/);
  assert.equal(glossary.find(g=>g.term==='Overwatch').definition,overwatch.description);
  const marshal=security.find(e=>e.id==='security-marshal');
  assert.equal(marshal.hp,100);assert.equal(marshal.ac,17);
  assert.ok(marshal.actions.filter(a=>['Heavy Blaster','Electrostaff'].includes(a.name)).every(a=>a.description.includes('1d10+4')));
  assert.match(marshal.actions.find(a=>a.name==='Lockdown').description,/start their turn within 15ft.*cannot Dash during that turn/);
  const turret=security.find(e=>e.id==='automated-security-turret');
  assert.equal(turret.speed,'0ft');assert.match(turret.actions.find(a=>a.name==='Limited Firing Arc').description,/fixed 90° firing arc/);
  assert.match(turret.actions.find(a=>a.name==='Target Tracking').description,/\+2 to attack rolls/);
  for(const e of security) assert.ok(search.searchEntries.some(x=>x.href===`/enemies?enemy=${e.id}` && x.category==='Enemies'));
  // v0.3.48: speeder cover, mounting and transport share canonical wording.
  const speederRule = title => data.speederRules.find(r => r.title === title).description;
  assert.match(speederRule('Operating a speeder'), /Mounting or dismounting a speeder requires a Bonus Action/);
  assert.match(speederRule('Operating a speeder'), /pilot may use an Action to move the speeder/);
  assert.match(speederRule('Damage and destruction'), /Occupants have Light Cover/);
  assert.equal(speederRule('Starship transport'), data.speederTransportRule);
  assert.match(data.speederTransportRule, /Light Freighter or larger starship without requiring a Cargo Bay or using additional Module Slots/);
  for (const phrase of ['dismounting', 'Occupants have Light Cover', 'Light Freighter or larger starship']) {
    assert.ok(search.searchEntries.some(e => e.href === '/speeders#speeder-rules' && e.body.includes(phrase)));
  }
  assert.match(readFileSync(join(root, 'client/src/pages/ShipsPage.tsx'), 'utf8'), /\[shipRules\.moduleInstallation,speederTransportRule,/);
  // Test GitHub Pages' 404-to-index fallback without a browser or network.
  const script = file => readFileSync(join(root, file), 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
  for (const input of ['/classes/jedi-knight/guardian?view=talents&talent=some%20id#section','/gm-quick-reference#environmental-destruction','/search?q=100%25+cover%26exposure','/getting-started?guide=5e#transition-topic-3']) {
    const url = new URL(input, 'https://blades-and-blasters.github.io');
    let redirect, restored;
    runInNewContext(script('client/public/404.html'), { window: { location: { origin: url.origin, pathname: url.pathname, search: url.search, hash: url.hash, replace: value => redirect=value } } });
    runInNewContext(script('client/index.html'), { URLSearchParams, window: { location: new URL(redirect), history: { replaceState: (_a,_b,value)=>restored=value } } });
    assert.equal(restored,input);
  }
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
  // Starter operations: first visit, migration, reload, removal and corrupt storage.
  const tutorialModule = require(join(out, 'operationPlannerWalkthrough.js'));
  let raw = null;
  const storage = { getItem: key => { assert.equal(key, planner.STORAGE_KEY); return raw; } };
  const originalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });
  try {
    const first = persistence.initialLibrary();
    assert.equal(first.needsSave, true);
    assert.equal(first.library.operations.length, 2);
    assert.equal(first.library.operations.find(o => o.id === first.library.activeId).name, 'Operation False Flag');
    const tutorial = first.library.operations.find(o => o.name === tutorialModule.WALKTHROUGH_NAME);
    assert.ok(tutorial);
    for (const kind of planner.recordKinds) {
      assert.ok(tutorial.records[kind].length);
      const r = tutorial.records[kind][0];
      for (const [key] of planner.fields[kind]) assert.ok(r.data[key], `${kind}: ${key}`);
    }
    assert.equal(tutorial.clocks.length, 2);
    const encounter = tutorial.records.encounters[0];
    assert.equal(planner.rosterTotals(encounter.enemies).initial, 16);
    assert.equal(planner.rosterTotals(encounter.enemies).reinforcements, 8);
    assert.equal(tutorial.clocks[1].owner, encounter.id);
    assert.equal(planner.applyEffect(tutorial.clocks[0], encounter.effects[0]).progress, 2);
    raw = JSON.stringify(first.library);
    const second = persistence.initialLibrary();
    assert.equal(second.needsSave, false);
    assert.deepEqual(second.library.operations.map(o => o.id), first.library.operations.map(o => o.id));
    const restoredTutorial = second.library.operations.find(o => o.id === tutorial.id);
    assert.deepEqual(restoredTutorial.records.encounters[0].links, encounter.links);
    assert.deepEqual(restoredTutorial.records.encounters[0].effects, encounter.effects);
    assert.ok(!planner.playerExport(restoredTutorial).includes(tutorial.records.objectives[0].notes));
    assert.ok(planner.playerExport(restoredTutorial).includes('Example public progress: 1/6'));
    raw = JSON.stringify(library);
    const migrated = persistence.initialLibrary();
    assert.equal(migrated.library.activeId, op.id);
    assert.equal(migrated.library.operations.length, 3);
    assert.deepEqual(migrated.library.operations[0], planner.normalizeOperation(op));
    const editedExample = planner.exampleOperation(); editedExample.notes = 'My custom changes';
    raw = JSON.stringify({...library, operations: [op, editedExample]});
    const existingExample = persistence.initialLibrary();
    assert.equal(existingExample.library.operations.length, 3);
    assert.equal(existingExample.library.operations.find(o => o.id === editedExample.id).notes, 'My custom changes');
    raw = JSON.stringify({...migrated.library, operations: [op]});
    assert.equal(persistence.initialLibrary().library.operations.length, 1);
    assert.equal(persistence.initialLibrary().needsSave, false);
    raw = JSON.stringify({...migrated.library, activeId: '', operations: []});
    assert.equal(persistence.initialLibrary().library.operations.length, 0);
    raw = '{bad JSON';
    const corrupt = persistence.initialLibrary();
    assert.equal(corrupt.needsSave, false);
    assert.equal(corrupt.library.operations.length, 0);
    assert.ok(corrupt.warning);
    assert.equal(raw, '{bad JSON');
  } finally {
    if (originalStorage) Object.defineProperty(globalThis, 'localStorage', originalStorage);
    else delete globalThis.localStorage;
  }
  const plannerPage = readFileSync(join(root, 'client/src/pages/OperationPlannerPage.tsx'), 'utf8');
  assert.match(plannerPage, /useState\(initial\.needsSave\)/);
  assert.match(plannerPage, /add\(walkthroughOperation\(\)\).*Load walkthrough/);
  const plannerSyntax = ts.transpileModule(plannerPage, {fileName: 'OperationPlannerPage.tsx', reportDiagnostics: true, compilerOptions: {jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022}});
  assert.equal(plannerSyntax.diagnostics.filter(d => d.category === ts.DiagnosticCategory.Error).length, 0);
  // v0.3.50 Character Workshop: pure baseline derivation and safe local backups.
  const cw = require(join(out, 'characterWorkshop.js'));
  const cp = require(join(out, 'characterWorkshopPersistence.js'));
  const defenseBuild={...cw.newBuild(),classId:'trooper',style:'defense'};
  assert.equal(cw.calculateBuild(defenseBuild).ac,cw.calculateBuild({...defenseBuild,style:''}).ac);
  const retiredBuild={...defenseBuild,armor:{id:'mesh-armor',mods:['compression-frame','load-distribution']}};
  const migratedBuild=cp.parseLibrary({version:1,activeId:retiredBuild.id,builds:[retiredBuild]}).builds[0];
  assert.deepEqual(migratedBuild.armor.mods,['load-distribution']);assert.match(migratedBuild.notes,/retired Compression Frame/);

  const build = cw.newBuild();
  assert.ok(cp.isBuild(build));
  assert.equal(cw.calculateBuild(build).hp, 10);
  assert.equal(cw.calculateBuild(build).pb, 2);
  build.level = 5; build.subclassId = 'guardian'; build.base.Constitution = 14; build.base.Dexterity = 16; build.base.Wisdom = 16;
  build.asi[4] = {...cw.blankScores(0), Constitution:2};
  build.armor = {id:'mesh-armor',mods:[]}; build.weapons[0]={id:'lightsaber',mods:[]};
  let stats=cw.calculateBuild(build);
  assert.equal(stats.hp,49); assert.equal(stats.ac,15); assert.equal(stats.pb,3); assert.equal(stats.forceAttack,6); assert.equal(stats.forcePoints,5); assert.equal(stats.known,5); assert.equal(stats.weaponRows[0].attack,7); assert.equal(stats.weaponRows[0].damageModifier,3);
  build.level=2; stats=cw.calculateBuild(build); assert.equal(stats.scores.Constitution,14); assert.equal(stats.sub,undefined);assert.equal(build.asi[4].Constitution,2);
  build.level=5; assert.equal(cw.calculateBuild(build).scores.Constitution,16);
  build.classId='smuggler';build.subclassId='scoundrel';build.level=10;build.armor={id:'',mods:[]};build.base.Charisma=16;assert.equal(cw.calculateBuild(build).ac,16);assert.equal(cw.calculateBuild(build).initiative,5);assert.equal(cw.calculateBuild(build).resources.find(r=>r.name==='Energy').value,150);
  build.classId='agent';build.subclassId='operative';build.level=11;build.skills=['Technology'];build.expertise=['Technology'];build.base.Intelligence=16;build.talents=['operative-t1-b'];build.gadgets={jetpack:2};build.inventory={jetpack:2};stats=cw.calculateBuild(build);assert.equal(stats.gadgetSlots,22);assert.equal(stats.inventorySlots,26);assert.equal(stats.gadgetAttack,7);assert.equal(stats.skillBonuses.find(x=>x.name==='Technology').bonus,11);assert.equal(stats.equipped,2);
  // Off-subclass talents survive saved builds, but cannot affect the active character.
  const talentBuild={...cw.newBuild(),classId:'agent',subclassId:'sniper',level:11,talents:['operative-t1-b','sentinel-t1-a','sniper-t1-a']};
  assert.ok(cp.isBuild(talentBuild));assert.equal(cw.workshopTalentTree(talentBuild).id,'sniper');
  let talentStats=cw.calculateBuild(talentBuild);assert.deepEqual(talentStats.talents.map(t=>t.id),['sniper-t1-a']);assert.equal(talentStats.inventorySlots,11);assert.equal(talentStats.speed,30);assert.ok(talentStats.warnings.includes('Talent Points: 1 unspent.'));assert.doesNotMatch(cw.buildSummary(talentBuild),/Operative T1|Sentinel T1/);
  talentBuild.subclassId='operative';talentStats=cw.calculateBuild(talentBuild);assert.deepEqual(talentStats.talents.map(t=>t.id),['operative-t1-b']);assert.equal(talentStats.inventorySlots,26);
  talentBuild.subclassId='';assert.equal(cw.workshopTalentTree(talentBuild),undefined);assert.equal(cw.calculateBuild(talentBuild).talents.length,0);
  talentBuild.classId='jedi-knight';talentBuild.subclassId='sentinel';assert.equal(cw.calculateBuild(talentBuild).speed,50);talentBuild.level=2;assert.equal(cw.workshopTalentTree(talentBuild).id,'sentinel');assert.equal(cw.calculateBuild(talentBuild).speed,30);assert.equal(cw.calculateBuild(talentBuild).talents.length,0);
  assert.equal(talentBuild.talents.length,3);
  build.classId='trooper';build.subclassId='commando';build.level=15;assert.equal(cw.subclassChoices(build).limit,8);assert.equal(cw.calculateBuild(build).gadgetSlots,3);
  build.classId='sith-inquisitor';build.subclassId='alchemist';build.level=13;assert.equal(cw.subclassChoices(build).limit,11);assert.equal(cw.calculateBuild(build).forcePoints,26);
  build.classId='bounty-hunter';build.subclassId='powertech';build.level=13;build.droids[0].plating=3;build.droids[0].chassis='heavy-chassis';build.droids[0].weapon='blaster-rifle';stats=cw.calculateBuild(build);assert.equal(stats.droids.length,2);assert.equal(stats.droids[0].ac,19);assert.equal(stats.droids[0].used,6);assert.equal(stats.droids[0].shields,20);
  assert.equal(cw.rollScore(()=>0),3); assert.equal(cw.rollScore(()=>0.999),18);
  let workshopCases=0;
  for(const c of data.classes)for(const sub of c.subclasses)for(let level=1;level<=18;level++){
    const b={...cw.newBuild(),classId:c.id,subclassId:sub.id,level};const st=cw.calculateBuild(b);
    assert.ok(Number.isFinite(st.hp)&&Number.isFinite(st.ac)&&Number.isFinite(st.pb));assert.equal(st.sub?.id,level>=3?sub.id:undefined);assert.ok(cp.isBuild(b));assert.equal(cw.workshopTalentTree(b)?.id,sub.id);assert.ok(cw.buildSummary(b).includes(c.name));workshopCases++;
  }
  // v0.3.56: targeted audit decisions, not just representative build coverage.
  const auditRules=require(join(out,'ruleSections.js'));
  assert.match(auditRules.coreMechanic('Short Rest vs. Long Rest'),/half maximum HP.*1 Supplies.*only Short Rest benefits/);
  assert.match(auditRules.combatRule('damage'),/Resistance X subtracts X/);
  assert.match(auditRules.combatRule('death'),/failed Death Saving Throw/);
  assert.match(auditRules.combatRule('duration-rounding'),/applying creature's Xth subsequent turn/);
  assert.match(auditRules.combatRule('attack-resolution'),/applicable Critical Hit range automatically hits/);
  assert.equal(data.items.find(i=>i.id==='emergency-shield-generator').price,1500);
  assert.match(data.items.find(i=>i.id==='emergency-shield-generator').description,/15 Shields lasting three turns/);
  assert.equal(data.forceAbilities.find(a=>a.id==='force-crush').range,'30ft');
  assert.match(data.forceAbilities.find(a=>a.id==='force-leap').description,/20ft.*without spending normal movement/);
  assert.match(data.forceAbilities.find(a=>a.id==='energy-absorption').description,/Resistance 5/);
  assert.match(data.gadgets.find(a=>a.id==='flamethrower').description,/five turns.*once per turn/);
  assert.match(data.weaponProperties.find(a=>a.name==='Spread Shot').description,/success negates damage/);
  const auditBuild=cw.newBuild();
  assert.ok(!cw.calculateBuild(auditBuild).resources.some(r=>r.name==='Focus'));
  auditBuild.level=2;assert.ok(cw.calculateBuild(auditBuild).resources.some(r=>r.name==='Focus'));
  auditBuild.level=16;auditBuild.subclassId='sentinel';auditBuild.talents=['sentinel-t4-a'];auditBuild.force=['force-lightning','force-leap'];
  let ast=cw.calculateBuild(auditBuild);assert.deepEqual(ast.grantedForce,['force-leap']);assert.equal(ast.activeForce.length,0);assert.ok(ast.warnings.some(w=>w.includes('Ineligible Force')));assert.ok(ast.allowedForce.every(a=>a.alignment!=='dark'));
  auditBuild.base.Strength=19;auditBuild.asi[4]={...cw.blankScores(0),Strength:2};ast=cw.calculateBuild(auditBuild);assert.equal(ast.scores.Strength,20);assert.ok(ast.warnings.some(w=>w.includes('cannot exceed 20')));
  auditBuild.classId='sith-warrior';auditBuild.subclassId='juggernaut';auditBuild.level=5;ast=cw.calculateBuild(auditBuild);assert.equal(ast.resources.find(r=>r.name==='Channel Hatred').value,2);assert.ok(ast.allowedForce.every(a=>a.alignment!=='light'));
  auditBuild.classId='trooper';auditBuild.subclassId='vanguard';ast=cw.calculateBuild(auditBuild);assert.equal(ast.resources.find(r=>r.name==='Shields').value,50);
  auditBuild.classId='bounty-hunter';auditBuild.subclassId='mercenary';auditBuild.level=11;auditBuild.skills=[];ast=cw.calculateBuild(auditBuild);assert.ok(ast.skillBonuses.filter(x=>cw.classSkillOptions(ast.c).includes(x.name)).every(x=>x.proficient));
  auditBuild.classId='jedi-consular';auditBuild.subclassId='sage';auditBuild.base.Charisma=8;auditBuild.base.Wisdom=16;ast=cw.calculateBuild(auditBuild);assert.equal(ast.skillBonuses.find(x=>x.name==='Persuasion').wisdomBonus,3);
  const allPregens=require(join(out,'pregeneratedCharacters.js')).pregeneratedCharacters;
  for(const c of allPregens){assert.ok(!('hitDice' in c));for(const line of c.sections.flatMap(s=>s.lines)){const name=line.match(/^\*\*(.+?)\*\* — Cost: .*Force Point/)?.[1];if(name){const a=data.forceAbilities.find(a=>a.name===name);assert.ok(a, name);assert.ok(a.alignment==='universal'||a.alignment===(c.className.startsWith('Jedi')?'light':'dark'),name);}}}
  console.log('PASS: v0.3.56 recovery, resistance, action timing, weapon/Gadget rules, alignment, granted abilities, ASI cap, resource and proficiency corrections.');
  const wl=cp.newLibrary();const dup=cp.duplicateBuild(wl.builds[0]);dup.base.Strength=19;assert.notEqual(dup.id,wl.activeId);assert.equal(wl.builds[0].base.Strength,10);
  const restoredW=cp.parseLibrary(JSON.parse(JSON.stringify(wl)));assert.deepEqual(restoredW,wl);
  const mergedW=cp.importBuilds(wl,restoredW);assert.equal(mergedW.builds.length,2);assert.notEqual(mergedW.activeId,wl.activeId);assert.equal(wl.builds.length,1);
  for(const bad of [{...wl,version:2},{...wl,activeId:'absent'},{...wl,builds:[{...wl.builds[0],level:0}]},{...wl,builds:[{...wl.builds[0],weapons:[{id:'unknown',mods:[]}]}]}])assert.throws(()=>cp.parseLibrary(bad));
  const storedW=new Map();const fakeW={getItem:k=>storedW.get(k)??null,setItem:(k,v)=>storedW.set(k,v)};assert.ok(cp.saveLibrary(fakeW,mergedW));assert.deepEqual(cp.loadLibrary(fakeW).library,mergedW);storedW.set(cp.STORAGE_KEY,'invalid json');assert.ok(cp.loadLibrary(fakeW).warning);assert.equal(storedW.get(cp.STORAGE_KEY),'invalid json');assert.equal(cp.saveLibrary({setItem(){throw Error('blocked');}},wl),false);
  assert.ok(search.searchEntries.some(e=>e.href==='/character-workshop'));
  await checkWorkshopUI(ts,root,data,cw,cp);
  console.log(`PASS: Character Workshop ${workshopCases} class/subclass/level combinations, HP/AC/skill/resource formulas, level rollback, companion configuration, backup/import and storage safety.`);
  console.log('PASS: starter operation default, walkthrough coverage, links, EP, clocks, exports, one-time migration, deletion and corrupt-storage safety.');
  console.log('PASS: strict core TypeScript compilation, snapshot parity, EP, equipment, search, canonical references, talent destinations, SPA deep links, planner import/export, clock and persistence smoke checks.');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
