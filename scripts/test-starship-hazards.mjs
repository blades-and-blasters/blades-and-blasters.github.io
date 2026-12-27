// Run with Node 24+: node scripts/test-starship-hazards.mjs
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {readFileSync} from 'node:fs';
registerHooks({resolve(s,c,n){try{return n(s,c)}catch(e){if(s.startsWith('.')&&!s.endsWith('.ts'))return n(s+'.ts',c);throw e;}}});
const {environmentalHazards,starshipHazards,starshipHazardRules}=await import('../client/src/lib/environmentalHazards.ts');
const {searchSite}=await import('../client/src/lib/siteSearch.ts');
const {shipModules}=await import('../client/src/lib/game-data/ships.ts');
const {archetypes,generatePlanet,parsePlanets}=await import('../client/src/lib/planetGenerator.ts');
const ids=new Set([...environmentalHazards,...starshipHazards].map(h=>h.id));
assert.equal(ids.size,environmentalHazards.length+starshipHazards.length);
assert.equal(environmentalHazards.length,69,'Do not mix spaceflight-only hazards into planetary generation.');
assert.equal(starshipHazards.length,13);
assert.equal(starshipHazards.filter(h=>h.layer==='Strategic').length,5);
for(const id of ['asteroid-fields','ion-clouds','nebulae','gravity-wells','orbital-debris-fields','solar-flares']){
 assert.ok(starshipHazards.some(h=>h.id===id),id);
}
for(const hazard of starshipHazards){
 assert.ok(hazard.effect&&hazard.protection);
 assert.ok(searchSite(hazard.name).some(e=>e.href===`/environmental-hazards#hazard-${hazard.id}`),hazard.name);
 assert.ok(!/Personal Temporary HP|opportunity attack|Exhaustion|\d+\s*ft\b/i.test(hazard.effect),hazard.name);
}
assert.match(starshipHazardRules.join(' '),/ship’s relevant ability score, not the pilot’s/);
assert.match(starshipHazardRules.join(' '),/Critical Damage Threshold/);
assert.match(starshipHazardRules.join(' '),/required to interrupt an existing charge-up/);
assert.match(starshipHazardRules.join(' '),/one check per meaningful route segment/);
assert.match(starshipHazards.find(h=>h.id==='ion-clouds').effect,/no excess loss carries over to hull HP/);
assert.match(starshipHazards.find(h=>h.id==='ion-clouds').effect,/does not itself cause a Systems Critical/);
assert.match(starshipHazards.find(h=>h.id==='gravity-wells').effect,/cannot initiate a hyperspace jump/);
for(const id of ['sensor-suite','deflector-shields'])assert.ok(shipModules.some(m=>m.id===id));
const page=readFileSync(new URL('../client/src/pages/EnvironmentalHazardsPage.tsx',import.meta.url),'utf8');
const ships=readFileSync(new URL('../client/src/pages/ShipsPage.tsx',import.meta.url),'utf8');
assert.match(page,/id="starship-hazards"/);assert.match(page,/filteredShips/);
assert.match(ships,/\/environmental-hazards#starship-hazards/);
assert.match(ships,/ship-module-\$\{mod.id\}/);
let seed=18745; const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
for(const archetype of archetypes)for(let i=0;i<15;i++){
 const p=generatePlanet({archetype},r);
 assert.ok(p.hazards.every(id=>!starshipHazards.some(h=>h.id===id)));
 assert.deepEqual(parsePlanets({version:1,activeId:p.id,planets:[p]}).planets,[p]);
}
console.log('PASS: 13 distinct ship hazards, strategic/tactical separation, site search, ship and module links, shield/critical timing, planetary generation compatibility.');
