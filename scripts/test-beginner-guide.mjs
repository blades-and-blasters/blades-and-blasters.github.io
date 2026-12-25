// Run with Node 24+: node scripts/test-beginner-guide.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {registerHooks} from 'node:module';

registerHooks({resolve(spec, context, next) {
  try { return next(spec, context); }
  catch (error) {
    if (spec.startsWith('.') && !spec.endsWith('.ts')) return next(spec + '.ts', context);
    throw error;
  }
}});
const guide = await import('../client/src/lib/game-data/beginner-guide.ts');
const {skills} = await import('../client/src/lib/game-data/skills.ts');
const {readPreference,writePreference,isStringArray} = await import('../client/src/lib/localPreferences.ts');
const {changelog} = await import('../client/src/lib/game-data/changelog.ts');
assert.equal(guide.beginnerGuideHref,'/getting-started?guide=beginner');
assert.ok(changelog.some(entry=>entry.version==='0.3.77'));
const ids = guide.beginnerTopics.map(topic=>topic.id);
assert.equal(new Set(ids).size,ids.length,'Topic identifiers must be unique.');
for(const id of ['what-is-a-ttrpg','how-play-works','what-you-need','dice','d20-rolls','character-sheet','skills','classes-and-levels','types-of-rolls','stakes-of-rolls','combat','combat-actions','tactical-maps','health-and-recovery','death-and-replacement','equipment-and-resources','reading-abilities','creating-a-character','roleplaying','outside-combat','working-as-a-party','good-play','tracking-your-character','first-session','where-next'])assert.ok(ids.includes(id),`Missing topic: ${id}`);
assert.ok(!ids.some(id=>id.includes('practice-encounter')));
assert.equal(guide.beginnerSkillRows.length,skills.length);
for(const skill of skills){
  const row=guide.beginnerSkillRows.find(row=>row.name===skill.name);
  assert.equal(row.ability,skill.ability,skill.name);
  assert.ok(row.example);
}
assert.equal(guide.beginnerSkillRows.find(s=>s.name==='Intimidation').abbreviation,'STR');
assert.equal(guide.beginnerSkillRows.find(s=>s.name==='Perception').abbreviation,'INT');
const body=id=>guide.beginnerTopics.find(topic=>topic.id===id).body;
assert.match(body('character-sheet'),/\+2 at level 1/);
assert.match(body('character-sheet'),/Untrained \| \+3 \| — \| \+3/);
assert.match(body('character-sheet'),/Proficient \| \+3 \| \+2 \| \+5/);
assert.match(body('character-sheet'),/Expertise \(if granted\) \| \+3 \| \+4 \| \+7/);
assert.match(body('good-play'),/GM has final authority/);
assert.match(body('good-play'),/cooperate with the party/);
assert.match(body('good-play'),/Share the spotlight/);
assert.match(body('good-play'),/Respect the fiction/);
assert.match(body('tactical-maps'),/Exposure rules/);
assert.match(body('health-and-recovery'),/−2 on the total of every roll/);
assert.match(body('health-and-recovery'),/one unit of Supplies/);
assert.doesNotMatch(body('combat-actions'),/\bdodg(?:e|ing)\b/i);
for(const sides of guide.beginnerDieSizes){
  assert.equal(guide.rollBeginnerDie(sides,()=>0),1);
  assert.equal(guide.rollBeginnerDie(sides,()=>0.999999),sides);
}
assert.deepEqual(guide.beginnerCheckResult(12,3,15),{total:15,success:true});
assert.deepEqual(guide.beginnerCheckResult(12,-3,15),{total:9,success:false});
assert.deepEqual(guide.beginnerCheckResult(20,0,30),{total:20,success:false});
assert.deepEqual(guide.beginnerCheckResult(1,5,5),{total:6,success:true});
const checklist=guide.beginnerChecklist.flatMap(group=>group.items);
assert.equal(new Set(checklist.map(item=>item.id)).size,checklist.length);
assert.equal(checklist.length,16);
const previous=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
const memory=new Map();
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
  getItem:key=>memory.get(key) ?? null, setItem:(key,value)=>memory.set(key,value),
}});
try{
  const key='beginner-guide.checklist.v1';
  assert.deepEqual(readPreference(key,[],isStringArray),[]);
  writePreference(key,[checklist[0].id,checklist[1].id]);
  assert.deepEqual(readPreference(key,[],isStringArray),[checklist[0].id,checklist[1].id]);
  writePreference(key,[]);
  assert.deepEqual(readPreference(key,[],isStringArray),[]);
}finally{
  if(previous)Object.defineProperty(globalThis,'localStorage',previous);else delete globalThis.localStorage;
}
const src=path=>readFileSync(new URL('../client/src/'+path,import.meta.url),'utf8');
const overview=src('pages/GettingStartedPage.tsx');
assert.match(overview,/PortalLink href=\{beginnerGuideHref\}/);
assert.match(overview,/Link href=\{beginnerGuideHref\}/);
assert.match(overview,/guide==='beginner'\?<BeginnerGuidePage\/>/);
assert.match(overview,/guide==='5e'\?<ComingFrom5ePage\/>/);
assert.match(src('lib/siteSearch.ts'),/add\('Pages','intelligence-dossier'/,'Retain preceding release search entry');
assert.match(src('lib/siteSearch.ts'),/\$\{beginnerGuideHref\}#beginner-\$\{topic.id\}/);
const page=src('pages/BeginnerGuidePage.tsx');
for(const component of ['DiceSampler','CheckPractice','AdvantageExample','AttackExample','TacticalMap','FirstSessionChecklist','NextPages'])assert.ok(page.includes('<'+component+'/>'),component);
assert.match(page,/writePreference\(checklistKey, checked\)/);
assert.match(page,/readPreference\(checklistKey, \[\], isStringArray\)/);
assert.match(page,/sectionId\(topic.id\)/);
console.log('PASS: 25 beginner topics, canonical skill mappings, proficiency and combat examples, die limits and d20 math, checklist storage, guide links and chapter search references.');
