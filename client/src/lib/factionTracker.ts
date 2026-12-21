import { newId } from './merchantGenerator';
import { makeRecord, type RecordItem } from './operationPlanner';

export const FACTION_STORAGE_KEY='bb.factions.v1';
export const factionTypes=['Government','Military','Corporation','Criminal syndicate','Religious order','Resistance movement','Guild','Tribal / cultural group','Mercenary company','Other'] as const;
export const powerLevels=['Minor','Local','Regional','Major','Galactic'] as const;
export const presenceLevels=['Covert','Minor','Established','Influential','Controlling'] as const;
export const partyDispositions=['Hostile','Distrustful','Neutral','Friendly','Allied'] as const;
export const relationshipTypes=['Ally','Friendly','Neutral','Rival','Enemy'] as const;
export type PlaceKind='sector'|'planet';
export type FactionPresence={kind:PlaceKind;placeId:string;placeName:string;level:typeof presenceLevels[number];known:boolean;notes:string};
export type FactionRelationship={factionId:string;type:typeof relationshipTypes[number];notes:string};
export type Faction={
 id:string;name:string;type:typeof factionTypes[number];customType:string;power:typeof powerLevels[number];known:boolean;
 leadership:string;methods:string;motivations:string;assets:string;activities:string;publicInfo:string;secrets:string;
 partyDisposition:typeof partyDispositions[number];partyKnown:boolean;partyNotes:string;
 presences:FactionPresence[];relationships:FactionRelationship[];
};
export type FactionLibrary={version:1;activeId:string;factions:Faction[]};
export type FactionContext={sectorId?:string;planetId?:string;sectorKnown?:boolean};
export type FactionPlace={kind:PlaceKind;id:string;name:string;known:boolean};
export type FactionMatch={faction:Faction;presences:FactionPresence[]};
export const emptyFactions=():FactionLibrary=>({version:1,activeId:'',factions:[]});
export const newFaction=(name='New faction'):Faction=>({id:newId(),name,type:'Other',customType:'',power:'Local',known:false,leadership:'',methods:'',motivations:'',assets:'',activities:'',publicInfo:'',secrets:'',partyDisposition:'Neutral',partyKnown:false,partyNotes:'',presences:[],relationships:[]});
export const factionType=(f:Faction)=>f.type==='Other'&&f.customType.trim()?f.customType:f.type;
export const presenceKey=(p:Pick<FactionPresence,'kind'|'placeId'>)=>p.kind+':'+p.placeId;
export function assignPresence(f:Faction,place:FactionPlace,level:FactionPresence['level']='Established'):Faction{
 if(f.presences.some(p=>p.kind===place.kind&&p.placeId===place.id)||f.presences.length>=300)return f;
 return {...f,presences:[...f.presences,{kind:place.kind,placeId:place.id,placeName:place.name,level,known:false,notes:''}]};
}
export function removeFaction(lib:FactionLibrary,id:string):FactionLibrary {
 const factions=lib.factions.filter(f=>f.id!==id).map(f=>({...f,relationships:f.relationships.filter(r=>r.factionId!==id)}));
 return {...lib,factions,activeId:lib.activeId===id?factions[0]?.id??'':lib.activeId};
}
export function factionsInContext(lib:FactionLibrary,context:FactionContext):FactionMatch[]{
 return lib.factions.flatMap(f=>{
  const presences=f.presences.filter(p=>p.kind==='sector'&&!!context.sectorId&&p.placeId===context.sectorId||p.kind==='planet'&&!!context.planetId&&p.placeId===context.planetId);
  return presences.length?[{faction:f,presences}]:[];
 });
}
const join=(lines:string[])=>lines.filter(Boolean).join('\n');
const publicSummary=(f:Faction)=>join([f.name+' — '+factionType(f),f.publicInfo,f.partyKnown?'Relationship with party: '+f.partyDisposition:'']);
const mayKnowPresence=(f:Faction,p:FactionPresence,context:FactionContext)=>f.known&&p.known&&(p.kind!=='sector'||context.sectorKnown!==false);
const presenceLine=(p:FactionPresence,context:FactionContext)=>p.level+(context.planetId&&p.kind==='sector'?' (regional presence)':' (local '+p.kind+' presence)');
export function contextualFactionText(lib:FactionLibrary,context:FactionContext,player=false):string{
 const sections=factionsInContext(lib,context).flatMap(({faction:f,presences})=>{
  const visible=player?presences.filter(p=>mayKnowPresence(f,p,context)):presences;
  if(!visible.length)return [];
  return [player?join([publicSummary(f),...visible.map(p=>presenceLine(p,context))]):join([f.name+' — '+factionType(f)+' · '+f.power+' power',...visible.map(p=>presenceLine(p,context)+(p.known?'':' (GM-only)')+(p.notes?' — '+p.notes:'')),'Relationship with party: '+f.partyDisposition+(f.partyKnown?'':' (GM-only)'),f.partyNotes,f.activities])];
 });
 return sections.length?'FACTIONS\n'+sections.join('\n\n'):'';
}
export function factionRecord(f:Faction,library:FactionLibrary,presences:FactionPresence[]=[],context?:FactionContext):RecordItem{
 const contacts=f.relationships.map(r=>(library.factions.find(q=>q.id===r.factionId)?.name??'Unavailable faction')+' — '+r.type+(r.notes?' ('+r.notes+')':''));
 const visible=presences.filter(p=>mayKnowPresence(f,p,context??{}));
 // A general manual import can disclose an already-known faction, but not unconfirmed territorial presence.
 const playerText=f.known&&(!context||visible.length>0)?join([publicSummary(f),...visible.map(p=>presenceLine(p,context??{}))]):'';
 const record=makeRecord('factions');
 return {...record,sourceFactionId:f.id,name:f.name,description:join([factionType(f)+' · '+f.power+' power',f.publicInfo,f.methods?'Modus operandi: '+f.methods:'',f.leadership?'Leadership: '+f.leadership:'',f.activities?'Current activities: '+f.activities:'',...presences.map(p=>presenceLine(p,context??{})+(p.notes?' — '+p.notes:''))]),playerText,notes:join([f.secrets,f.partyNotes?'Party dealings / obligations: '+f.partyNotes:'','Snapshot from Faction Tracker; the operation can diverge.']),data:{...record.data,goals:f.motivations,assets:f.assets,influence:f.power,relationships:contacts.join('\n'),partyRelationship:f.partyDisposition+(f.partyKnown?'':' (GM-only)')}};
}
export function contextualFactionRecords(lib:FactionLibrary,context:FactionContext):RecordItem[]{
 return factionsInContext(lib,context).map(m=>factionRecord(m.faction,lib,m.presences,context));
}
export function factionText(lib:FactionLibrary,places:readonly FactionPlace[],player=false):string{
 const place=(p:FactionPresence)=>places.find(q=>q.kind===p.kind&&q.id===p.placeId);
 const lines=lib.factions.filter(f=>!player||f.known).map(f=>{
  const presences=f.presences.filter(p=>!player||p.known&&place(p)?.known).map(p=>p.level+' — '+(place(p)?.name??p.placeName+' (unavailable)')+(!player?(p.known?'':' (GM-only)')+(p.notes?' — '+p.notes:''):''));
  if(player)return join([publicSummary(f),...presences]);
  return join([f.name+' — '+factionType(f)+' · '+f.power+' power',f.known?'Player-known':'GM-only',f.publicInfo,f.leadership?'Leadership: '+f.leadership:'',f.methods?'Modus operandi: '+f.methods:'',f.motivations?'Motivations: '+f.motivations:'',f.assets?'Assets: '+f.assets:'',f.activities?'Current activities: '+f.activities:'','Relationship with party: '+f.partyDisposition+(f.partyKnown?'':' (GM-only)'),f.partyNotes,...presences,...f.relationships.map(r=>r.type+' — '+(lib.factions.find(q=>q.id===r.factionId)?.name??'Unavailable faction')+(r.notes?' — '+r.notes:'')),f.secrets]);
 });
 return [player?'FACTIONS — PLAYER INFORMATION':'FACTION TRACKER — GM ONLY',...lines].join('\n\n');
}

const obj=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const str=(x:unknown,max=200):x is string=>typeof x==='string'&&x.length<=max;
const id=(x:unknown):x is string=>str(x)&&x.trim().length>0;
const one=(x:unknown,values:readonly string[])=>typeof x==='string'&&values.includes(x);
const unique=<T>(xs:T[],key:(x:T)=>string)=>new Set(xs.map(key)).size===xs.length;
function validPresence(x:unknown):x is FactionPresence{return obj(x)&&one(x.kind,['sector','planet'])&&id(x.placeId)&&str(x.placeName)&&one(x.level,presenceLevels)&&typeof x.known==='boolean'&&str(x.notes,20000);}
function validRelationship(x:unknown):x is FactionRelationship{return obj(x)&&id(x.factionId)&&one(x.type,relationshipTypes)&&str(x.notes,20000);}
function validFaction(x:unknown):x is Faction{
 return obj(x)&&id(x.id)&&str(x.name)&&one(x.type,factionTypes)&&str(x.customType)&&one(x.power,powerLevels)&&typeof x.known==='boolean'&&['leadership','methods','motivations','assets','activities','publicInfo','secrets','partyNotes'].every(k=>str(x[k],20000))&&one(x.partyDisposition,partyDispositions)&&typeof x.partyKnown==='boolean'&&Array.isArray(x.presences)&&x.presences.length<=300&&x.presences.every(validPresence)&&unique(x.presences,presenceKey)&&Array.isArray(x.relationships)&&x.relationships.length<=199&&x.relationships.every(validRelationship)&&unique(x.relationships,r=>r.factionId)&&!x.relationships.some(r=>r.factionId===x.id);
}
export function parseFactions(x:unknown):FactionLibrary{
 if(!obj(x)||x.version!==1||!Array.isArray(x.factions)||x.factions.length>200||!x.factions.every(validFaction)||!unique(x.factions,f=>f.id)||!str(x.activeId)||x.activeId!==''&&!x.factions.some(f=>f.id===x.activeId))throw Error('Invalid or unsupported faction backup. Existing records have not been changed.');
 const factions=x.factions as Faction[],ids=new Set(factions.map(f=>f.id));
 if(factions.some(f=>f.relationships.some(r=>!ids.has(r.factionId))))throw Error('Faction backup contains an invalid relationship.');
 return {version:1,activeId:x.activeId||factions[0]?.id||'',factions};
}
export function loadFactions(storage:Pick<Storage,'getItem'>):{library:FactionLibrary;warning:string}{
 try{const raw=storage.getItem(FACTION_STORAGE_KEY);return {library:raw?parseFactions(JSON.parse(raw)):emptyFactions(),warning:''};}catch{return {library:emptyFactions(),warning:'Saved factions could not be read. Automatic saving is paused to protect existing data.'};}
}
export function readFactions(){try{return loadFactions(window.localStorage);}catch{return {library:emptyFactions(),warning:'Local storage is unavailable. Export a backup before leaving.'};}}
export function saveFactions(storage:Pick<Storage,'setItem'>,library:FactionLibrary):boolean{
 try{storage.setItem(FACTION_STORAGE_KEY,JSON.stringify(library));return true;}catch{return false;}
}
