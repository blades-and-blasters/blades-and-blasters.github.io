// Node 24+: node scripts/test-intelligence-dossier.mjs
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {readFileSync} from 'node:fs';
registerHooks({resolve(spec,context,next){
  try{return next(spec,context)}catch(error){
    if(spec.startsWith('.')&&!spec.endsWith('.ts'))return next(spec+'.ts',context);
    throw error;
  }
}});
const p=await import('../client/src/lib/operationPlanner.ts');
const {walkthroughOperation}=await import('../client/src/lib/operationPlannerWalkthrough.ts');
const {initialLibrary}=await import('../client/src/lib/operationPlannerPersistence.ts');

let op=p.makeOperation(); op.name='SECRET OPERATION NAME';
op.briefing='Ordinary briefing';
const encounter=p.makeRecord('encounters');encounter.name='SECRET ENCOUNTER';
const alternative=p.makeRecord('encounters');alternative.name='Alternative encounter';
const npc=p.makeRecord('npcs');npc.name='SECRET NPC';
op.records.encounters.push(encounter,alternative);op.records.npcs.push(npc);
const legacy=structuredClone(op);
delete legacy.records.dossier;
delete legacy.records.encounters[0].informationRewards;
const restored=p.parseLibrary({version:1,operations:[legacy],activeId:legacy.id});
assert.deepEqual(restored.operations[0].records.dossier,[]);
assert.deepEqual(restored.operations[0].records.encounters[0].informationRewards,[]);
assert.equal(restored.operations[0].records.encounters[0].name,encounter.name);
assert.equal(restored.activeId,legacy.id);
const entry=p.makeRecord('dossier');
entry.name='SECRET RECORD TITLE';entry.description='SECRET TRUTH';entry.notes='SECRET NOTES';
entry.tags='SECRET TAG';entry.links=[npc.id];entry.data={...entry.data,source:'SECRET SOURCE',reliability:'SECRET RELIABILITY',publicTitle:'Shipping manifest',publicSource:'Anonymous trader',publicAssessment:'Unverified'};
entry.playerText='A freighter may depart for the outer system next week.';
op=p.addInformationReward(op,encounter.id,entry);
assert.equal(op.records.dossier.length,1);
assert.deepEqual(op.records.encounters[0].informationRewards,[entry.id]);
assert.equal(op.records.dossier[0].data.visibility,'Undiscovered');
assert.equal(p.addInformationReward(op,encounter.id,entry),op);
assert.equal(p.grantInformation(op,alternative.id,entry.id),op);
assert.equal(p.grantInformation(op,encounter.id,npc.id),op);
assert.doesNotMatch(p.playerDossier([op]),/Shipping manifest|freighter|SECRET/);
assert.doesNotMatch(p.playerExport(op),/Shipping manifest|freighter|SECRET/);
assert.match(p.gmExport(op),/SECRET TRUTH/);
assert.match(p.gmExport(op),/Information rewards:\*\* SECRET RECORD TITLE/);
op.records.encounters[0].data.status='Resolved';
assert.doesNotMatch(p.playerDossier([op]),/Shipping manifest/);
op=p.grantInformation(op,encounter.id,entry.id);
assert.equal(op.records.dossier[0].data.visibility,'Discovered');
assert.equal(p.grantInformation(op,encounter.id,entry.id),op);
for(const share of [p.playerDossier([op]),p.playerExport(op)]){
  assert.match(share,/Shipping manifest/);
  assert.match(share,/Anonymous trader/);
  assert.match(share,/Unverified/);
  assert.match(share,/freighter/);
  assert.doesNotMatch(share,/SECRET/);
}
assert.doesNotMatch(p.playerExport(op,['dossier'],[]),/Shipping manifest/);
assert.doesNotMatch(p.playerExport(op,['encounters']),/Shipping manifest/);
assert.match(p.playerExport(op,['dossier'],[entry.id]),/Shipping manifest/);
const hidden=p.makeRecord('dossier');hidden.data.publicTitle='UNAWARDED CLUE';hidden.playerText='UNAWARDED TEXT';op.records.dossier.push(hidden);
const blank=p.makeRecord('dossier');blank.data.visibility='Discovered';blank.data.publicTitle='BLANK CLUE';op.records.dossier.push(blank);
const second=p.makeOperation();second.name='SECRET SECOND OP';
const rumor=p.makeRecord('dossier');rumor.name='SECRET RUMOR';rumor.data.visibility='Discovered';rumor.playerText='A separate rumor.';second.records.dossier.push(rumor);
const cumulative=p.playerDossier([op,second]);
assert.match(cumulative,/Shipping manifest/);assert.match(cumulative,/A separate rumor/);
assert.doesNotMatch(cumulative,/SECRET|UNAWARDED|BLANK CLUE/);
assert.equal(p.sharedIntelligence([op,second]).length,2);
const normalized=p.normalizeOperation(JSON.parse(JSON.stringify(op)));
assert.equal(normalized.records.dossier[0].data.visibility,'Discovered');
assert.deepEqual(normalized.records.encounters[0].informationRewards,[entry.id]);
const corrupt=structuredClone(op);
corrupt.records.encounters[0].informationRewards=[entry.id,entry.id,npc.id,'missing'];
assert.deepEqual(p.normalizeOperation(corrupt).records.encounters[0].informationRewards,[entry.id]);
const deleted=p.removeRecord(normalized,entry.id);
assert.deepEqual(deleted.records.encounters[0].informationRewards,[]);
assert.doesNotMatch(p.playerDossier([deleted]),/Shipping manifest/);
const withoutEncounter=p.removeRecord(normalized,encounter.id);
assert.match(p.playerDossier([withoutEncounter]),/Shipping manifest/);
const copied=p.duplicateOperation(normalized);
assert.notEqual(copied.id,normalized.id);
assert.deepEqual(copied.records.encounters[0].informationRewards,[entry.id]);
assert.match(p.playerDossier([copied]),/Shipping manifest/);
assert.equal(p.sharedIntelligence([normalized,copied]).length,1);
const template=p.duplicateOperation({...normalized,template:true});
assert.doesNotMatch(p.playerDossier([template]),/Shipping manifest/);
assert.deepEqual(template.records.encounters[0].informationRewards,[entry.id]);
const walkthrough=walkthroughOperation();
for(const kind of p.recordKinds){
  assert.ok(walkthrough.records[kind].length,kind);
  for(const [key] of p.fields[kind])assert.ok(walkthrough.records[kind][0].data[key],kind+': '+key);
}
assert.ok(walkthrough.records.encounters[0].informationRewards.length);
assert.doesNotMatch(p.playerDossier([walkthrough]),/Example lead/);
const example=p.exampleOperation();
assert.ok(example.records.dossier.length);
assert.ok(example.records.encounters.some(r=>r.informationRewards?.length));
assert.doesNotMatch(p.playerDossier([example]),/Maintenance route/);
const raw=JSON.stringify({version:1,activeId:legacy.id,operations:[legacy],starterOperationsAdded:true});
const oldStorage=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>raw}});
try{
 const loaded=initialLibrary();
 assert.equal(loaded.warning,'');
 assert.equal(loaded.library.operations.length,1);
 assert.deepEqual(loaded.library.operations[0].records.dossier,[]);
}finally{if(oldStorage)Object.defineProperty(globalThis,'localStorage',oldStorage);else delete globalThis.localStorage;}
// The dossier search result deep-links to the actual tab, not a new or missing route.
const source=(file)=>readFileSync(new URL('../client/src/'+file,import.meta.url),'utf8');
assert.match(source('lib/siteSearch.ts'),/Intelligence Dossier','\/operation-planner\?tab=dossier'/);
assert.match(source('pages/OperationPlannerPage.tsx'),/search.get\('tab'\)==='dossier'/);
assert.match(source('pages/OperationPlannerPage.tsx'),/grantInformation\(o,r.id,id\)/);
assert.match(source('components/operation-planner/intelligence.tsx'),/Award information/);
console.log('PASS: legacy saves, explicit grant and idempotence, hidden/blank intelligence exclusion, GM-only fields, selected and cumulative player exports, valid reward references, deletion, duplication, templates and starter examples.');
