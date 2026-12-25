// Run with Node 24+: node scripts/test-sector-planet-inheritance.mjs
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
registerHooks({resolve(s,c,n){try{return n(s,c)}catch(e){if(s.startsWith('.')&&!s.endsWith('.ts'))return n(s+'.ts',c);throw e;}}});
const {archetypes,sectorOutlierChance,sectorArchetypeWeights,chooseSectorArchetype,chooseSectorPopulation,chooseSectorLocation,generatePlanet,parsePlanets,populationLevels,applyPlanet}=await import('../client/src/lib/planetGenerator.ts');
const {newSector,newSectorEvent,newTracker}=await import('../client/src/lib/sectorTracker.ts');
const {defaults}=await import('../client/src/lib/merchantGenerator.ts');
let seed=70823;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
const factory={...newSector('Custom manufacturing'),exports:['trade-refined-alloys','trade-droid-components','trade-machine-components','trade-microelectronics'],imports:['trade-raw-ore','trade-construction-materials']};
const farms={...newSector('Custom agricultural'),exports:['trade-agricultural-produce','trade-processed-foodstuffs','trade-exotic-spices'],imports:['trade-industrial-chemicals','trade-machine-components']};
assert.equal(sectorOutlierChance,.25);
const distribution=sector=>{
 const counts=Object.fromEntries(archetypes.map(w=>[w,0]));
 for(let i=0;i<20000;i++)counts[chooseSectorArchetype(sector,rng)]++;
 return counts;
};
const industrial=distribution(factory),agricultural=distribution(farms);
assert.ok(industrial.Industrial>agricultural.Industrial*2.5);
assert.ok(agricultural.Temperate+agricultural.Forest+agricultural.Wetlands>2*(industrial.Temperate+industrial.Forest+industrial.Wetlands));
for(const counts of [industrial,agricultural])for(const world of archetypes)assert.ok(counts[world]>400,world);
// The unconditional branch can return every world, even in an industrial sector.
for(let i=0;i<archetypes.length;i++){let calls=0;assert.equal(chooseSectorArchetype(factory,()=>calls++===0?.01:(i+.5)/archetypes.length),archetypes[i]);}
const explicit=sectorArchetypeWeights(factory);
assert.deepEqual(sectorArchetypeWeights({...factory,events:[{...newSectorEvent(),exports:['trade-agricultural-produce'],imports:['trade-machine-components']}]}),explicit,'Temporary events must not change permanent archetype weighting');
const rich={...factory,economy:'Prosperous'},poor={...factory,economy:'Impoverished'};
const populationMean=(s)=>Array.from({length:3000},()=>populationLevels.indexOf(chooseSectorPopulation('Industrial',s,s.economy,rng))).reduce((a,b)=>a+b,0)/3000;
assert.ok(populationMean(rich)>populationMean(poor)+.25);
const electronics={...newSector('Electronics'),exports:['trade-microelectronics','trade-scientific-instruments','trade-droid-components']};
const refining={...newSector('Refining'),exports:['trade-fuel-cells','trade-industrial-chemicals']};
const locationShare=(s,l)=>Array.from({length:5000},()=>chooseSectorLocation('Industrial',s,'Stable',rng)).filter(x=>x===l).length/5000;
assert.ok(locationShare(electronics,'Technology center')>locationShare(refining,'Technology center')+.12);
assert.ok(locationShare(refining,'Fuel refinery')>locationShare(electronics,'Fuel refinery')+.12);
const sector={...factory,economy:'At war',security:'Secure',controller:'Local Authority'};
let economyMatches=0,securityMatches=0,extra=0,missingExtra=0;
for(let i=0;i<600;i++){
 const p=generatePlanet({sector,archetype:'Industrial'},rng);
 assert.equal(p.archetype,'Industrial');
 assert.equal(p.controller,sector.controller);
 assert.equal(p.sectorId,sector.id);
 if(p.economy===sector.economy)economyMatches++;
 if(p.security===sector.security)securityMatches++;
 if(p.exports.some(id=>id==='trade-droid-components'))extra++;else missingExtra++;
 assert.equal(new Set(p.exports).size,p.exports.length);
 assert.ok(!p.imports.some(id=>p.exports.includes(id)));
 assert.deepEqual(parsePlanets({version:1,activeId:p.id,planets:[p]}).planets,[p]);
 assert.equal(applyPlanet(defaults,p,sector).location,p.location);
}
assert.ok(economyMatches>400&&economyMatches<500,'Direct economic inheritance must stay near 75% with local variation.');
assert.ok(securityMatches>400&&securityMatches<520,'Security retains local variation.');
assert.ok(extra>0&&missingExtra>0,'Inherit some compatible trade goods, not every time.');
for(const regional of newTracker().sectors){
 const p=generatePlanet({sector:regional},rng);
 assert.ok(archetypes.includes(p.archetype));
 assert.equal(p.sectorId,regional.id);
}
const illicit={...newSector('Custom illicit region'),exports:['spice','trade-death-sticks','trade-tibanna-gas','trade-restricted-technology','trade-luxury-goods'],economy:'Impoverished'};
for(let i=0;i<50;i++){
 const p=generatePlanet({sector:illicit,archetype:'Urban'},rng);
 assert.ok(!p.exports.some(id=>['spice','trade-death-sticks','trade-tibanna-gas','trade-restricted-technology'].includes(id)));
 if(p.economy==='Impoverished')assert.ok(!p.exports.includes('trade-luxury-goods'));
}
console.log('PASS: custom sector industrial and agricultural weighting, all archetype outliers, development and merchant location, temporary event isolation, explicit types, compatible trade and 75% inheritance.');
console.log('Industrial versus agricultural sector draws (20,000 each):',industrial,agricultural);
console.log('Economic matches:',economyMatches+'/600; security matches:',securityMatches+'/600; additional droid-component export:',extra+'/600.');
