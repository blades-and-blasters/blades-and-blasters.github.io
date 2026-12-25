import { calculateEncounterBudget, enemies } from './gameData';

export const STORAGE_KEY = 'bb.operation-planner.v1';
export const operationTypes = ['Assault','Defense','Infiltration','Espionage','Sabotage','Assassination','Rescue','Extraction','Reconnaissance','Investigation','Escort','Pursuit','Diplomacy','Smuggling','Custom'];
export const encounterTypes = ['Combat','Social','Infiltration','Technical','Investigation','Exploration','Pursuit','Acquisition','Recovery','Environmental','Narrative','Custom'];
export const recordKinds = ['objectives','encounters','locations','npcs','factions','events','rewards','dossier'] as const;
export type Kind = typeof recordKinds[number];
export const kindLabels: Record<Kind,string> = {objectives:'Objectives',encounters:'Encounters & Opportunities',locations:'Locations',npcs:'NPCs',factions:'Factions',events:'Events & Complications',rewards:'Rewards & Consequences',dossier:'Intelligence Dossier'};
export const singular: Record<Kind,string> = {objectives:'Objective',encounters:'Opportunity',locations:'Location',npcs:'NPC',factions:'Faction',events:'Event',rewards:'Reward / consequence',dossier:'Dossier entry'};
export type Field = [string,string,(readonly string[])?];
const visibility = ['Undiscovered','Known','Obvious','Conditional','GM-only'];
export const fields: Record<Kind,Field[]> = {
 objectives:[['priority','Priority',['Primary','Secondary','Optional']],['visibility','Discovery status',visibility],['status','Status',['Available','Completed','Failed','Unavailable']],['success','Success criteria'],['failure','Failure conditions'],['requirements','Prerequisites'],['benefits','Rewards'],['consequences','Consequences']],
 encounters:[['visibility','Discovery status',visibility],['status','Availability',['Available','Conditional','Unavailable','Resolved']],['discovery','Discovery'],['requirements','Requirements'],['costs','Costs'],['benefits','Benefits'],['risks','Risks'],['consequences','Consequences'],['resolution','Suggested resolution / checks'],['alternatives','Alternative approaches'],['repeatability','Repeatability',['Once','Repeatable','At GM discretion']],['deployment','Deployment / terrain'],['tactics','Opposition tactics / morale']],
 locations:[['access','Accessibility'],['routes','Entrances & exits'],['terrain','Terrain & Cover'],['hazards','Environmental hazards'],['security','Security'],['interest','Points of interest'],['secrets','Hidden information']],
 npcs:[['role','Role'],['allegiance','Allegiance'],['disposition','Disposition'],['motivation','Motivations'],['fears','Fears'],['knowledge','Knowledge'],['assets','Assets'],['leverage','Leverage'],['relationships','Relationships'],['reactions','Likely reactions']],
 factions:[['allegiance','Affiliation / insignia'],['goals','Goals'],['assets','Resources'],['influence','Influence'],['partyRelationship','Relationship with party'],['relationships','Relationships'],['reactions','Likely responses']],
 events:[['trigger','Trigger'],['consequences','Consequences'],['availability','Opportunities unlocked / lost'],['status','Status',['Potential','Occurred','Averted']]],
 dossier:[['visibility','Discovery status',['Undiscovered','Discovered']],['intelType','Information type',['Lead','Rumor','Evidence','Contact','Location','Threat','Access','Other']],['source','Source / acquisition circumstances'],['reliability','GM assessment / reliability'],['publicTitle','Player-facing title'],['publicSource','Player-facing source'],['publicAssessment','Player-facing assessment']],
 rewards:[['category','Type',['Reward','Consequence','Both']],['trigger','Conditions'],['benefits','Benefits'],['costs','Costs / repercussions'],['partial','Partial success']],
};
export interface EnemyGroup {id:string; enemyId:string; quantity:number; reinforcement:boolean; notes:string}
export interface ClockEffect {id:string; clockId:string; action:'adjust'|'pause'|'resume'|'retire'|'reset'; delta:number; label:string}
export interface RecordItem {id:string;sourceFactionId?:string;informationRewards?:string[]; name:string; description:string; playerText:string; notes:string; types:string[]; tags:string; links:string[]; data:Record<string,string>; enemies:EnemyGroup[]; statblock:string; effects:ClockEffect[]}
export interface Threshold {id:string; at:number; text:string}
export interface Clock {id:string; name:string; owner:string; type:string; segments:number; start:number; progress:number; visibility:'GM-only'|'Public'|'Partial'; publicName:string; advance:string; reduce:string; completion:string; repeatable:boolean; status:'Active'|'Paused'|'Retired'; thresholds:Threshold[]; links:string[]}
export interface Operation {id:string; name:string; types:string[]; customType:string; premise:string; briefing:string; patron:string; opposition:string; setting:string; circumstances:string; complications:string; notes:string; logistics:string; levels:number[]; records:Record<Kind,RecordItem[]>; clocks:Clock[]; template:boolean}
export interface Library {version:1; activeId:string; operations:Operation[]; starterOperationsAdded?:true}
export const uid=()=>globalThis.crypto?.randomUUID?.() ?? `op-${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,Math.trunc(n)));
export const makeRecord=(kind:Kind):RecordItem=>({id:uid(),...(kind==='encounters'?{informationRewards:[]}:{}),name:`New ${singular[kind].toLowerCase()}`,description:'',playerText:'',notes:'',types:[],tags:'',links:[],data:Object.fromEntries(fields[kind].filter(f=>f[2]).map(f=>[f[0],f[2]![0]])),enemies:[],statblock:'',effects:[]});
export const makeClock=(owner=''):Clock=>({id:uid(),name:'New clock',owner,type:'Threat',segments:6,start:0,progress:0,visibility:'GM-only',publicName:'',advance:'',reduce:'',completion:'',repeatable:false,status:'Active',thresholds:[],links:[]});
export const makeOperation=():Operation=>({id:uid(),name:'Untitled operation',types:[],customType:'',premise:'',briefing:'',patron:'',opposition:'',setting:'',circumstances:'',complications:'',notes:'',logistics:'',levels:[1,1,1,1],records:Object.fromEntries(recordKinds.map(k=>[k,[]])) as unknown as Operation['records'],clocks:[],template:false});
export const recordsOf=(op:Operation)=>recordKinds.flatMap(kind=>op.records[kind].map(record=>({kind,record})));
export function removeRecord(op:Operation,id:string):Operation {
 const removed=new Set([id,...op.clocks.filter(c=>c.owner===id).map(c=>c.id)]);
 return {...op,records:Object.fromEntries(recordKinds.map(k=>[k,op.records[k].filter(r=>r.id!==id).map(r=>({...r,links:r.links.filter(l=>!removed.has(l)),...(k==='encounters'?{informationRewards:(r.informationRewards??[]).filter(l=>!removed.has(l))}:{}),effects:r.effects.filter(e=>!removed.has(e.clockId))}))])) as Operation['records'],clocks:op.clocks.filter(c=>!removed.has(c.id)).map(c=>({...c,links:c.links.filter(l=>!removed.has(l))}))};
}
export function removeClock(op:Operation,id:string):Operation {
 return {...op,clocks:op.clocks.filter(c=>c.id!==id).map(c=>({...c,links:c.links.filter(l=>l!==id)})),records:Object.fromEntries(recordKinds.map(k=>[k,op.records[k].map(r=>({...r,links:r.links.filter(l=>l!==id),effects:r.effects.filter(e=>e.clockId!==id)}))])) as Operation['records']};
}
export function applyEffect(clock:Clock,e:ClockEffect):Clock {
 if(e.action==='adjust') return clock.status==='Active'?{...clock,progress:clamp(clock.progress+e.delta,0,clock.segments)}:clock;
 if(e.action==='reset')return {...clock,progress:clock.start,status:'Active'};
 return {...clock,status:e.action==='pause'?'Paused':e.action==='resume'?'Active':'Retired'};
}
export function rosterTotals(groups:EnemyGroup[]) {
 let initial=0,reinforcements=0,unrated=0;
 for(const g of groups){const ep=enemies.find(e=>e.id===g.enemyId)?.encounterPoints;if(ep===undefined)unrated+=g.quantity;else if(g.reinforcement)reinforcements+=ep*g.quantity;else initial+=ep*g.quantity;}
 return {initial,reinforcements,unrated};
}
export const standardBudget=(op:Operation)=>calculateEncounterBudget(op.levels);
// Validate imported and persisted data; never spread arbitrary imported properties into records.
const obj=(v:unknown):Record<string,unknown>=>v!==null&&typeof v==='object'&&!Array.isArray(v)?v as Record<string,unknown>:{};
const str=(v:unknown)=>typeof v==='string'?v.slice(0,100000):'';
const mergeLegacy=(current:string,label:string,legacy:string)=>legacy.trim()?[current,`${label}: ${legacy}`].filter(Boolean).join('\n\n'):current;
const arr=(v:unknown):unknown[]=>Array.isArray(v)?v.slice(0,1000):[];
const strings=(v:unknown)=>arr(v).filter((x):x is string=>typeof x==='string').map(str);
const num=(v:unknown,d:number,min:number,max:number)=>typeof v==='number'&&Number.isFinite(v)?clamp(v,min,max):d;
const one=<T extends string>(v:unknown,options:readonly T[],fallback:T):T=>options.includes(v as T)?v as T:fallback;
export function normalizeOperation(value:unknown):Operation {
 const a=obj(value);if(typeof a.name!=='string'||!a.records||typeof a.records!=='object')throw new Error('Invalid operation: name and records are required.');
 const base=makeOperation();const seen=new Set<string>();const ident=(v:unknown)=>{let id=str(v);if(!id||seen.has(id))id=uid();seen.add(id);return id;};
 const records=Object.fromEntries(recordKinds.map(k=>[k,arr(obj(a.records)[k]).map(v=>{const r=obj(v);const data={...obj(r.data)};if(k==='encounters'){data.benefits=mergeLegacy(str(data.benefits),'Recovery / resupply',str(data.recovery));data.requirements=mergeLegacy(str(data.requirements),'Availability conditions',str(data.availability));}return {id:ident(r.id),...(k==='factions'&&typeof r.sourceFactionId==='string'&&r.sourceFactionId?{sourceFactionId:str(r.sourceFactionId)}:{}),...(k==='encounters'?{informationRewards:[...new Set(strings(r.informationRewards))]}:{}),name:str(r.name)||singular[k],description:str(r.description),playerText:str(r.playerText),notes:str(r.notes),types:strings(r.types),tags:str(r.tags),links:strings(r.links),data:Object.fromEntries(fields[k].map(([key,,options])=>[key,options?one(data[key],["",...options],options[0]):str(data[key])])),statblock:str(r.statblock),enemies:arr(r.enemies).map(v=>{const g=obj(v);return {id:ident(g.id),enemyId:str(g.enemyId),quantity:num(g.quantity,1,1,999),reinforcement:g.reinforcement===true,notes:str(g.notes)};}),effects:arr(r.effects).map(v=>{const e=obj(v);return {id:ident(e.id),clockId:str(e.clockId),action:one(e.action,['adjust','pause','resume','retire','reset'],'adjust'),delta:num(e.delta,1,-24,24),label:str(e.label)};})};})])) as Operation['records'];
 const encounterIds=new Set(records.encounters.map(r=>r.id));
 const clocks=arr(a.clocks).map(v=>{const c=obj(v);const segments=num(c.segments,6,2,24);return {id:ident(c.id),name:str(c.name)||'Clock',owner:encounterIds.has(str(c.owner))?str(c.owner):'',type:one(c.type,['Threat','Progress','Countdown','Suspicion','Custom'],'Custom'),segments,start:num(c.start,0,0,segments),progress:num(c.progress,0,0,segments),visibility:one(c.visibility,['GM-only','Public','Partial'],'GM-only'),publicName:str(c.publicName),advance:str(c.advance),reduce:str(c.reduce),completion:str(c.completion),repeatable:c.repeatable===true,status:one(c.status,['Active','Paused','Retired'],'Active'),thresholds:arr(c.thresholds).map(v=>{const t=obj(v);return {id:ident(t.id),at:num(t.at,1,1,segments),text:str(t.text)};}),links:strings(c.links)};});
 const valid=new Set([...recordKinds.flatMap(k=>records[k].map(r=>r.id)),...clocks.map(c=>c.id)]);const clockIds=new Set(clocks.map(c=>c.id));
 const dossierIds=new Set(records.dossier.map(r=>r.id));
 for(const r of records.encounters)r.informationRewards=(r.informationRewards??[]).filter(id=>dossierIds.has(id));
 for(const k of recordKinds)for(const r of records[k]){r.links=r.links.filter(l=>valid.has(l)&&l!==r.id);r.effects=r.effects.filter(e=>clockIds.has(e.clockId));}
 for(const c of clocks)c.links=c.links.filter(l=>valid.has(l)&&l!==c.id);
 const levels=arr(a.levels).slice(0,30).map(l=>num(l,1,1,18));
 return {...base,id:str(a.id)||base.id,name:str(a.name)||base.name,types:strings(a.types),customType:str(a.customType),premise:str(a.premise),briefing:str(a.briefing),patron:str(a.patron),opposition:str(a.opposition),setting:str(a.setting),circumstances:str(a.circumstances),complications:str(a.complications),notes:mergeLegacy(str(a.notes),'Logistics / recovery',str(a.logistics)),logistics:'',levels:levels.length?levels:base.levels,records,clocks,template:a.template===true};
}
export function parseLibrary(value:unknown):Library {const a=obj(value);if(a.version!==1||!Array.isArray(a.operations))throw new Error('Unsupported operation file version.');const operations=arr(a.operations).map(normalizeOperation);const ids=new Set<string>();for(const op of operations){if(ids.has(op.id))op.id=uid();ids.add(op.id);}return {version:1,operations,activeId:operations.some(o=>o.id===a.activeId)?str(a.activeId):operations[0]?.id??'',...(a.starterOperationsAdded===true?{starterOperationsAdded:true as const}:{})};}
export function duplicateOperation(op:Operation):Operation {const copy=normalizeOperation(JSON.parse(JSON.stringify(op)));copy.id=uid();copy.name+=op.template?' — new operation':' (copy)';copy.template=false;if(op.template)for(const r of copy.records.dossier)r.data.visibility='Undiscovered';return copy;}
export function duplicateRecord(r:RecordItem):RecordItem {return {...JSON.parse(JSON.stringify(r)),id:uid(),name:r.name+' (copy)',enemies:r.enemies.map(g=>({...g,id:uid()})),effects:r.effects.map(e=>({...e,id:uid()}))};}
// An Information reward is a manual grant, not a consequence of opening or resolving an encounter.
export function grantInformation(op:Operation,encounterId:string,entryId:string):Operation {
 const encounter=op.records.encounters.find(r=>r.id===encounterId);
 if(!encounter?.informationRewards?.includes(entryId))return op;
 const entry=op.records.dossier.find(r=>r.id===entryId);
 if(!entry||!entry.playerText.trim()||entry.data.visibility==='Discovered')return op;
 return {...op,records:{...op.records,dossier:op.records.dossier.map(r=>r.id===entryId?{...r,data:{...r.data,visibility:'Discovered'}}:r)}};
}
export function addInformationReward(op:Operation,encounterId:string,entry:RecordItem):Operation {
 const encounter=op.records.encounters.find(r=>r.id===encounterId);
 if(!encounter||op.records.dossier.some(r=>r.id===entry.id))return op;
 return {...op,records:{...op.records,dossier:[...op.records.dossier,{...entry,data:{...entry.data,visibility:'Undiscovered'}}],encounters:op.records.encounters.map(r=>r.id===encounterId?{...r,informationRewards:[...new Set([...(r.informationRewards??[]),entry.id])]}:r)}};
}
export interface SharedIntelligence {title:string;text:string;source:string;assessment:string}
// Strict player allowlist: the private record name, links, GM assessment and truth NEVER enter this projection.
export function sharedIntelligence(operations:readonly Operation[],recordIds:readonly string[]|null=null):SharedIntelligence[] {
 const entries:SharedIntelligence[]=[];const seen=new Set<string>();
 for(const op of operations)for(const r of op.records.dossier){
  if(r.data.visibility!=='Discovered'||!r.playerText.trim()||(recordIds!==null&&!recordIds.includes(r.id)))continue;
  const entry={title:r.data.publicTitle?.trim()||'Intelligence',text:r.playerText.trim(),source:r.data.publicSource?.trim()||'',assessment:r.data.publicAssessment?.trim()||''};
  // Operation copies preserve record IDs; do not print the same unchanged clue twice.
  const key=JSON.stringify([r.id,entry]);if(seen.has(key))continue;seen.add(key);entries.push(entry);
 }
 return entries;
}
function intelligenceMarkdown(entry:SharedIntelligence):string {
 return [`### ${entry.title}`,entry.text,entry.source?`**Source:** ${entry.source}`:'',entry.assessment?`**Assessment:** ${entry.assessment}`:''].filter(Boolean).join('\n\n');
}
export function playerDossier(operations:readonly Operation[]):string {
 const entries=sharedIntelligence(operations);
 return ['# Intelligence dossier',...(entries.length?entries.map(intelligenceMarkdown):['No information has been shared yet.'])].join('\n\n');
}
export function playerExport(op:Operation,selected:readonly Kind[]=recordKinds,recordIds:readonly string[]|null=null,includeClocks=true):string {
 // Explicit allowlist: no GM name, descriptions, links, metadata, clock triggers or other private data.
 const parts=['# Mission briefing',op.briefing];
 for(const k of selected){const safe=k==='dossier'?sharedIntelligence([op],recordIds).map(intelligenceMarkdown):op.records[k].filter(r=>recordIds===null||recordIds.includes(r.id)).map(r=>r.playerText.trim()).filter(Boolean);if(safe.length)parts.push(`## ${kindLabels[k]}`,safe.join('\n\n'));}
 const visible=op.clocks.filter(c=>c.visibility!=='GM-only'&&c.publicName.trim());if(includeClocks&&visible.length)parts.push('## Public clocks',...visible.map(c=>`${c.publicName}: ${c.visibility==='Public'?`${c.progress}/${c.segments}`:'Progress not disclosed'}`));return parts.filter(Boolean).join('\n\n');
}
export function gmExport(op:Operation,selected:readonly Kind[]=recordKinds,includeOverview=true,includeClocks=true,includeStats=true,recordIds:readonly string[]|null=null):string {
 const all=recordsOf(op);const name=(id:string)=>all.find(a=>a.record.id===id)?.record.name??op.clocks.find(c=>c.id===id)?.name??id;
 const lines=[`# ${op.name}`];const field=(label:string,value:unknown)=>{if(value!==''&&value!==undefined&&value!==null)lines.push(`**${label}:** ${value}`);};
 if(includeOverview){field('Types',[...op.types,op.customType].filter(Boolean).join(', '));for(const [key,label] of [['premise','Premise'],['briefing','Briefing'],['patron','Patron'],['opposition','Opposition'],['setting','Setting'],['circumstances','Initial circumstances'],['complications','Complications'],['notes','GM notes']] as const)field(label,op[key]);}
 const printEnemy=(id:string)=>{const e=enemies.find(e=>e.id===id);if(!e){field('Statblock unavailable',id);return;}lines.push(`#### ${e.name}`);field('Faction / size',`${e.faction} / ${e.size}`);field('AC / HP / shields / speed',`${e.ac} / ${e.hp} / ${e.shields??0} / ${e.speed}`);field('EP',e.encounterPoints??'Unrated');field('Ability scores',`STR ${e.str}, DEX ${e.dex}, CON ${e.con}, INT ${e.int}, WIS ${e.wis}, CHA ${e.cha}`);field('Traits',e.traits.join(', '));for(const a of e.actions)field(`${a.name} (${a.type})`,a.description);field('Tactics',e.tactics);field('Doctrine',e.doctrineNote);};
 for(const k of selected){const chosen=op.records[k].filter(r=>recordIds===null||recordIds.includes(r.id));if(!chosen.length)continue;lines.push(`## ${kindLabels[k]}`);for(const r of chosen){lines.push(`### ${r.name}`);field('Types',r.types.join(', '));field('Tags',r.tags);field('Description',r.description);for(const [key,label] of fields[k])field(label,r.data[key]);field('Related',r.links.map(name).join(', '));if(k==='encounters')field('Information rewards',(r.informationRewards??[]).map(name).join(', '));if(k==='dossier')field('Available from encounters',op.records.encounters.filter(e=>e.informationRewards?.includes(r.id)).map(e=>e.name).join(', '));field('Player-facing text',r.playerText);field('GM notes',r.notes);if(r.statblock)field('Associated statblock',enemies.find(e=>e.id===r.statblock)?.name??r.statblock);for(const g of r.enemies){field(g.reinforcement?'Reinforcement':'Enemy',`${g.quantity} × ${enemies.find(e=>e.id===g.enemyId)?.name??g.enemyId}${g.notes?' — '+g.notes:''}`);}if(r.enemies.length){const t=rosterTotals(r.enemies);field('Known EP',`${t.initial} initial + ${t.reinforcements} reinforcement; ${t.unrated} unrated`);}for(const e of r.effects)field('Clock effect',`${e.label}: ${name(e.clockId)} ${e.action==='adjust'?e.delta:e.action}`);if(includeStats)for(const id of new Set([...r.enemies.map(g=>g.enemyId),r.statblock].filter(Boolean)))printEnemy(id);}}
 if(includeClocks&&op.clocks.length){lines.push('## Clocks');for(const c of op.clocks){lines.push(`### ${c.name}`);field('Scope',c.owner?name(c.owner):'Operation-wide');field('Progress',`${c.progress}/${c.segments} (${c.status}), starts ${c.start}`);field('Type / visibility',`${c.type} / ${c.visibility}`);field('Public name',c.publicName);field('Advance',c.advance);field('Reduce',c.reduce);for(const t of c.thresholds)field(`At ${t.at}/${c.segments}`,t.text);field('Completion',c.completion);field('Repeatable',c.repeatable?'Yes':'No');field('Related',c.links.map(name).join(', '));}}
 return lines.join('\n\n');
}
export function exampleOperation():Operation {
 const op=makeOperation();op.name='Operation False Flag';op.types=['Espionage','Infiltration'];op.levels=[8,8,8,8];op.premise='Classified intelligence is held in the captain’s private quarters while a reception takes place.';op.briefing='Retrieve classified intelligence from the Imperial station. Avoid exposing Rebel involvement if possible.';op.setting='Imperial listening station';op.patron='Rebel Intelligence';op.opposition='Galactic Empire';
 const add=(k:Kind,name:string,description:string,data:Record<string,string>={})=>{const r={...makeRecord(k),name,description};r.data={...r.data,...data};op.records[k].push(r);return r;};
 const objective=add('objectives','Retrieve the intelligence','Recover the archive from the private quarters.',{success:'Obtain a readable copy.'});objective.playerText='Primary objective: recover the classified intelligence.';
 const reception=add('locations','Reception hall','A formal reception is in progress.');const terminal=add('locations','Maintenance terminal','A terminal with access to the surveillance network.');const quarters=add('locations','Private quarters','Restricted archive access.');
 const lover=add('npcs','Former partner','Possesses spare credentials.',{motivation:'Resents the captain',leverage:'A favor or negotiation'});const captain=add('npcs','Captain Voss','Station commander.',{motivation:'Protect the archive',fears:'Public embarrassment',allegiance:'Galactic Empire'});const empire=add('factions','Galactic Empire','Station security.',{allegiance:'Galactic Empire'});captain.links=[empire.id,reception.id];
 const security={...makeClock(),name:'Security closes in',advance:'Detected activity or significant delays',reduce:'Successful interference with surveillance',completion:'Station lockdown',thresholds:[{id:uid(),at:2,text:'Additional patrols'},{id:uid(),at:4,text:'Secondary routes close'}]};op.clocks.push(security);
 const talk=add('encounters','The jilted lover','A former partner may provide spare credentials.',{discovery:'Talk to station personnel.',costs:'A favor, payment or negotiation.',benefits:'Access credentials.',risks:'An outstanding obligation.'});talk.types=['Social'];talk.links=[lover.id,objective.id,reception.id];
 const hack=add('encounters','Security feeds','Interfere with station surveillance.',{discovery:'Reconnaissance.',costs:'Time and a Slicing attempt.',benefits:'Security clock −1.',risks:'Security escalation on failure.'});hack.types=['Technical'];hack.links=[terminal.id,objective.id,security.id];hack.effects=[{id:uid(),clockId:security.id,action:'adjust',delta:-1,label:'Successful Slicing'},{id:uid(),clockId:security.id,action:'adjust',delta:1,label:'Detected attempt'}];
 const distraction=add('encounters','Reception distraction','Draw the captain away from the restricted area.',{costs:'Time or a favor.',benefits:'Temporary opening.',risks:'Suspicion increases.'});distraction.types=['Social'];distraction.links=[captain.id,reception.id,quarters.id];op.clocks.push({...makeClock(distraction.id),name:'Captain’s suspicion',segments:4,type:'Suspicion',advance:'Suspicious behavior',reduce:'Convincing deception',completion:'Captain leaves with an escort'});
 const drink=add('encounters','The captain’s drink','An opportunity to temporarily incapacitate the captain during the reception, adjudicated by the GM.',{discovery:'Observe the reception.',requirements:'Access to the reception and an appropriate fictional item.',costs:'A consumable and a chance of discovery.',benefits:'The captain is temporarily unavailable.',risks:'Security investigation if discovered.'});drink.types=['Acquisition','Social'];drink.links=[captain.id,reception.id,objective.id];
 const passage=add('encounters','Maintenance passage','A less-used service route bypasses the restricted corridor.',{discovery:'Station schematics or a maintenance worker.',costs:'Time and reconnaissance.',benefits:'Avoid the guard detail.',risks:'May become inaccessible during lockdown.'});passage.types=['Infiltration'];passage.links=[terminal.id,quarters.id,security.id];
 const guard=add('encounters','Guard detail','A security group protects the restricted corridor.',{costs:'Combat resources and possible injuries.',benefits:'Direct access.',risks:'Alarm and reinforcement.'});guard.types=['Combat'];guard.links=[quarters.id,objective.id,security.id];const trooper=enemies.find(e=>e.faction==='Galactic Empire'&&e.name==='Stormtrooper')??enemies.find(e=>e.faction==='Galactic Empire');if(trooper)guard.enemies=[{id:uid(),enemyId:trooper.id,quantity:3,reinforcement:false,notes:''}];guard.effects=[{id:uid(),clockId:security.id,action:'adjust',delta:2,label:'Alarm raised'}];
 const intel=add('dossier','Maintenance routing intelligence','The maintenance terminal contains a usable service corridor map.',{visibility:'Undiscovered',intelType:'Lead',source:'Security feeds',reliability:'Verified station schematics',publicTitle:'Maintenance route',publicSource:'Station terminal',publicAssessment:'Current station schematics'});
 intel.playerText='The maintenance corridor bypasses the restricted checkpoint and connects to the officers’ quarters. A maintenance hatch provides an alternative exit.';
 intel.links=[terminal.id,passage.id,quarters.id];hack.informationRewards=[intel.id];
 add('events','Station lockdown','Routes become restricted.',{trigger:'Security clock fills',consequences:'Secondary exits close.'}).links=[security.id,quarters.id];add('rewards','Recovered intelligence','Information valuable to Rebel Intelligence.',{category:'Reward',trigger:'Primary objective completed',benefits:'Intelligence and faction goodwill'}).links=[objective.id];return op;
}
