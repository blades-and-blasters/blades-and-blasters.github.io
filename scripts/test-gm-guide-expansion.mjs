// Run with Node 24+: node scripts/test-gm-guide-expansion.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {registerHooks} from 'node:module';
registerHooks({resolve(s,c,n){try{return n(s,c)}catch(e){if(s.startsWith('.')&&!s.endsWith('.ts'))return n(s+'.ts',c);throw e;}}});
const {gmGuide,playerGuide}=await import('../client/src/lib/game-data/guides.ts');
const {searchSite}=await import('../client/src/lib/siteSearch.ts');
const {starshipHazards,starshipHazardRules}=await import('../client/src/lib/environmentalHazards.ts');
const {splitRuleText}=await import('../client/src/lib/glossary.ts');
const idSet=new Set(gmGuide.map(c=>c.id));
assert.equal(idSet.size,gmGuide.length);
assert.equal(gmGuide.length,14);
assert.equal(playerGuide.length,7);
const body=id=>gmGuide.find(c=>c.id===id)?.description??'';
for(const id of ['sectors-and-planets','tracking-factions','running-merchants','creating-new-enemies']){
 assert.ok(body(id).length>3000,id);
 const chapter=gmGuide.find(c=>c.id===id);
 assert.ok(searchSite(chapter.title).some(e=>e.href==='/gm-guide?chapter='+id),chapter.title);
}
for(const title of ['Galactic Sector Tracker','Planet Generator','Laws & Services','75%','25%','GM backups'])assert.ok(body('sectors-and-planets').includes(title),title);
for(const term of ['Presence','Party disposition','perspective','confirmed','snapshot'])assert.ok(body('tracking-factions').includes(term),term);
for(const term of ['Special orders','Buying from players','Selling to players','105%','20%','15%','Copy for VTT','trade goods'])assert.ok(body('running-merchants').toLowerCase().includes(term.toLowerCase()),term);
assert.match(body('designing-operations'),/Intelligence Dossier/);
assert.match(body('designing-operations'),/mark them discovered only when earned/);
for(const term of ['Dockside Inspector Droid','Unrated','Action, Bonus Action, Reaction','corresponding turn','do not fill the whole rated budget'])assert.ok(body('creating-new-enemies').includes(term),term);
assert.match(body('running-bosses'),/corresponding turn in the following round begins/);
const debris=starshipHazards.find(h=>h.id==='orbital-debris-fields');
assert.ok(!splitRuleText(debris.effect,'environmental').some(p=>p.entry?.id==='concentration'));
const solar=starshipHazards.find(h=>h.id==='solar-flares');
assert.match(solar.effect,/one additional Systems Critical regardless of the saving throw result or remaining Shields/);
assert.match(solar.effect,/On failure, take 3d8 damage; on success, take half damage/);
assert.match(starshipHazardRules.join(' '),/explicitly causes a Systems Critical can bypass Shields/);
const ui=readFileSync(new URL('../client/src/pages/GMGuidePage.tsx',import.meta.url),'utf8');
for(const id of ['sectors-and-planets','tracking-factions','running-merchants','creating-new-enemies','designing-operations','running-starship-combat'])assert.ok(ui.includes('"'+id+'"'),id);
console.log('PASS: 4 substantive new GM chapters, searchable chapter links, tracker and procurement workflows, unrated custom statblock example, consistent Unrelenting and spaceflight rulings.');
