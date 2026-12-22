// Run with Node 24+: node scripts/test-intimidation.mjs
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {readFileSync} from 'node:fs';
registerHooks({resolve(spec,context,next){
  try{return next(spec,context)}catch(error){
    if(spec.startsWith('.')&&!spec.endsWith('.ts'))return next(spec+'.ts',context);
    throw error;
  }
}});
const {skills}=await import('../client/src/lib/gameData.ts');
const {skillsByAbility}=await import('../client/src/lib/ruleSections.ts');
const {newBuild,calculateBuild}=await import('../client/src/lib/characterWorkshop.ts');
const {buildPacket}=await import('../client/src/lib/roll20Export.ts');
const {pregeneratedCharacters}=await import('../client/src/lib/pregeneratedCharacters.ts');
const {comingFrom5eGuide}=await import('../client/src/lib/game-data/guides.ts');
assert.equal(skills.find(s=>s.name==='Intimidation').ability,'Strength');
assert.deepEqual(skillsByAbility.find(s=>s.ability==='Strength').skills.map(s=>s.name),['Athletics','Intimidation']);
assert.ok(!skillsByAbility.find(s=>s.ability==='Charisma').skills.some(s=>s.name==='Intimidation'));
assert.match(comingFrom5eGuide,/Intimidation \| \*\*Strength, not Charisma/);
const b=newBuild();
b.classId='agent'; b.level=5; b.base.Strength=18; b.base.Charisma=8;
for(const [rank,expected] of [[0,4],[1,7],[2,10]]){
  b.skills=rank?['Intimidation']:[]; b.expertise=rank===2?['Intimidation']:[];
  const skill=calculateBuild(b).skillBonuses.find(s=>s.name==='Intimidation');
  assert.equal(skill.bonus,expected);
  assert.equal(skill.expert,rank===2);
  const packet=buildPacket(b);
  assert.equal(packet.attrs.skill_intimidation_bonus,expected);
  assert.equal(packet.attrs.skill_intimidation_rank,rank);
}
b.classId='jedi-consular'; b.skills=['Intimidation']; b.expertise=[];
assert.equal(calculateBuild(b).skillBonuses.find(s=>s.name==='Intimidation').wisdomBonus,undefined);
for(const pc of pregeneratedCharacters){
  const listed=pc.details.join(' ').match(/Intimidation ([+-]\d+)/);
  if(listed)assert.equal(Number(listed[1]),Math.floor((pc.scores[0]-10)/2)+3,pc.name);
}
for(const path of ['../roll20/sheet.html']){
  const html=readFileSync(new URL(path,import.meta.url),'utf8');
  assert.match(html,/Intimidation \(STR\)/);
  assert.doesNotMatch(html,/Intimidation \(CHA\)/);
  assert.match(html,/"name":"Intimidation","key":"intimidation","stat":"str"/);
}
console.log('PASS: skill mapping, guide, untrained/proficient/expertise totals, Consular skill option, Roll20 export, pregens and legacy Roll20 sheet.');
