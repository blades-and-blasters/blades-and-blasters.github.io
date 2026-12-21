import { contextualFactionText, type FactionLibrary } from './factionTracker';
import { circumstances, tradeCatalogue, tradeIds, newId, type Config, type RegionalMarket } from './merchantGenerator';

export const SECTOR_STORAGE_KEY='bb.galactic-sectors.v1';
export const politicalStatuses=['Unspecified','Unified','Contested','Occupied','Fragmented','At war'] as const;
export const securityStatuses=['Unspecified','Secure','Patrolled','Dangerous','Lawless','Active combat'] as const;
export type SectorEvent={
 id:string; name:string; status:'Active'|'Resolved'; public:boolean; date:string; expiry:string;
 summary:string; notes:string; imports:string[]; exports:string[];
};
export type Sector={
 id:string; name:string; public:boolean; identity:string; controller:string; controllerKnown:boolean;
 political:typeof politicalStatuses[number]; economy:Config['circumstance']; security:typeof securityStatuses[number];
 statusKnown:boolean; tradeKnown:boolean; factions:string; secretFactions:string; locations:string; secretLocations:string;
 imports:string[]; exports:string[]; restrictedGoods:string[]; tradeNotes:string; publicNotes:string; notes:string;
 connections:string[]; events:SectorEvent[];
};
export type SectorTracker={version:1; name:string; date:string; activeId:string; sectors:Sector[]};
export const tradeNames=new Map(tradeCatalogue.map(e=>[e.id,e.name]));
const trade=(...ids:string[])=>ids.map(id=>'trade-'+id);
const unique=(ids:string[])=>[...new Set(ids)];
export const newSector=(name='New region',id=newId()):Sector=>({
 id,name,public:true,identity:'',controller:'',controllerKnown:true,political:'Unspecified',economy:'Stable',security:'Unspecified',
 statusKnown:true,tradeKnown:true,factions:'',secretFactions:'',locations:'',secretLocations:'',
 imports:[],exports:[],restrictedGoods:[],tradeNotes:'',publicNotes:'',notes:'',connections:[],events:[]
});
export const newSectorEvent=():SectorEvent=>({id:newId(),name:'New event',status:'Active',public:false,date:'',expiry:'',summary:'',notes:'',imports:[],exports:[]});
// Editable prompts only; the GM changes political/economic/security statuses separately.
export const eventTemplates=[
 {name:'Poor harvest',summary:'Food production has fallen below local requirements.',imports:trade('agricultural-produce','processed-foodstuffs'),exports:[]},
 {name:'Mining operation opens',summary:'A new producer has brought mineral shipments into the regional market.',imports:trade('machine-components'),exports:trade('raw-ore','precious-metals')},
 {name:'Shipyard expansion',summary:'Ship construction increases demand for industrial and electronic components.',imports:trade('refined-alloys','machine-components','microelectronics'),exports:[]},
 {name:'Military demobilization',summary:'Military procurement has declined and surplus industrial stock is reaching the market.',imports:[],exports:trade('fuel-cells','refined-alloys','machine-components')},
 {name:'Research initiative',summary:'New laboratories need specialist equipment and materials.',imports:trade('scientific-instruments','microelectronics','rare-crystals'),exports:[]},
 {name:'Fuel refinery shutdown',summary:'Production has been disrupted and replacement fuel shipments are needed.',imports:trade('fuel-cells','industrial-chemicals'),exports:[]},
 {name:'Disaster relief effort',summary:'Relief organizations are seeking essential supplies and rebuilding materials.',imports:trade('medical-cargo','water-reserves','processed-foodstuffs','construction-materials'),exports:[]},
 {name:'Trade route reopens',summary:'Freight services are resuming; choose which imported goods become more available.',imports:[],exports:[]},
 {name:'Blockade imposed',summary:'Choose the commodities affected by restricted freight access. Adjust regional economic status if the broader market is Blockaded.',imports:[],exports:[]},
 {name:'Pirate activity',summary:'Freight transport has become less reliable; determine any affected commodities and adjust security if appropriate.',imports:[],exports:[]},
] as const;
export function eventFromTemplate(name:string,date=''):SectorEvent{
 const template=eventTemplates.find(t=>t.name===name);
 return {...newSectorEvent(),...(template?{name:template.name,summary:template.summary,imports:[...template.imports],exports:[...template.exports]}:{}),date};
}

type Seed=[string,string,string,string[],string[]];
const seeds:Seed[]=[
 ['deep-core','Deep Core','Isolated installations and specialized technology.',trade('fuel-cells','medical-cargo','processed-foodstuffs'),trade('scientific-instruments','microelectronics')],
 ['core-worlds','Core Worlds','High-end commerce and advanced manufacturing.',trade('luxury-goods','historical-artifacts','rare-crystals'),trade('microelectronics','medical-cargo','luxury-spirits')],
 ['colonies','Colonies','Established industrial and commercial centers.',trade('raw-ore','fuel-cells','microelectronics'),trade('refined-alloys','machine-components','construction-materials')],
 ['inner-rim','Inner Rim','Established agriculture and industry.',trade('machine-components','microelectronics','fuel-cells'),trade('agricultural-produce','processed-foodstuffs','fine-textiles')],
 ['expansion-region','Expansion Region','Resource extraction and developing industries.',trade('machine-components','medical-cargo','processed-foodstuffs'),trade('raw-ore','precious-metals','refined-alloys')],
 ['northern-mid-rim','Northern Mid Rim','Regional manufacturing and trade.',trade('raw-ore','fuel-cells','microelectronics'),trade('machine-components','droid-components','refined-alloys')],
 ['southern-mid-rim','Southern Mid Rim','Agricultural and regional commercial centers.',trade('machine-components','medical-cargo','industrial-chemicals'),trade('agricultural-produce','processed-foodstuffs','water-reserves')],
 ['northern-outer-rim','Northern Outer Rim','Frontier settlements and remote industry.',trade('medical-cargo','machine-components','processed-foodstuffs'),trade('raw-ore','fuel-cells','refined-alloys')],
 ['eastern-outer-rim','Eastern Outer Rim','Resource worlds and independent trade.',trade('medical-cargo','machine-components','water-reserves'),trade('raw-ore','precious-metals','rare-crystals')],
 ['southern-outer-rim','Southern Outer Rim','Remote agricultural settlements and independent commerce.',trade('machine-components','medical-cargo','fuel-cells'),trade('agricultural-produce','processed-foodstuffs','exotic-spices')],
 ['western-outer-rim','Western Outer Rim','Exploration and isolated resource colonies.',trade('medical-cargo','fuel-cells','machine-components'),trade('raw-ore','precious-metals','rare-crystals')],
 ['hutt-space','Hutt Space','High-value and illicit trade networks.',trade('luxury-goods','precious-metals','microelectronics'),['spice',...trade('death-sticks','luxury-spirits')]],
 ['corporate-sector','Corporate Sector','Commercial manufacturing and industrial supply chains.',trade('raw-ore','fuel-cells','microelectronics'),trade('machine-components','droid-components','industrial-chemicals')],
 ['wild-space','Wild Space','Exploration, isolated settlements and salvage.',trade('medical-cargo','water-reserves','machine-components'),trade('raw-ore','rare-crystals')],
 ['unknown-regions','Unknown Regions','Isolated civilizations and unexplored resources.',trade('fuel-cells','medical-cargo','machine-components'),trade('rare-crystals','precious-metals')],
];
const defaultLinks:[string,string][]=[
 ['deep-core','core-worlds'],['core-worlds','colonies'],['colonies','inner-rim'],['inner-rim','expansion-region'],
 ['expansion-region','northern-mid-rim'],['expansion-region','southern-mid-rim'],['northern-mid-rim','southern-mid-rim'],
 ['northern-mid-rim','northern-outer-rim'],['northern-mid-rim','eastern-outer-rim'],['northern-mid-rim','western-outer-rim'],
 ['southern-mid-rim','eastern-outer-rim'],['southern-mid-rim','southern-outer-rim'],['southern-mid-rim','western-outer-rim'],
 ['northern-outer-rim','eastern-outer-rim'],['northern-outer-rim','western-outer-rim'],['northern-outer-rim','corporate-sector'],
 ['eastern-outer-rim','southern-outer-rim'],['eastern-outer-rim','hutt-space'],['southern-outer-rim','western-outer-rim'],
 ['southern-outer-rim','wild-space'],['western-outer-rim','unknown-regions'],['eastern-outer-rim','wild-space'],
];
export function newTracker():SectorTracker{
 const sectors=seeds.map(([id,name,identity,imports,exports])=>({...newSector(name,id),identity,imports:[...imports],exports:[...exports],connections:defaultLinks.flatMap(([a,b])=>a===id?[b]:b===id?[a]:[])}));
 return {version:1,name:'Galactic campaign',date:'',activeId:sectors[0].id,sectors};
}
// Active events override base regional supply and demand; later entries win.
export function regionalMarket(sector:Sector):RegionalMarket{
 const imports=new Set(sector.imports),exports=new Set(sector.exports);
 for(const event of sector.events.filter(e=>e.status==='Active')){
  for(const id of event.imports){exports.delete(id);imports.add(id);}
  for(const id of event.exports){imports.delete(id);exports.add(id);}
 }
 return {sectorId:sector.id,sectorName:sector.name,imports:[...imports],exports:[...exports],restrictedGoods:[...sector.restrictedGoods]};
}
export function applySector(config:Config,sector:Sector):Config{
 const {planetMarket,...rest}=config;
 const same=planetMarket?.sectorId===sector.id;
 return {...rest,...(same?{planetMarket}:{}),circumstance:same?config.circumstance:sector.economy,regionalMarket:regionalMarket(sector)};
}
export function detachSector(config:Config):Config{
 const {regionalMarket:_,...rest}=config;return rest;
}
export function updateSector(tracker:SectorTracker,sector:Sector):SectorTracker{
 return {...tracker,sectors:tracker.sectors.map(s=>s.id===sector.id?sector:s)};
}
export function connectSectors(tracker:SectorTracker,a:string,b:string,on:boolean):SectorTracker{
 if(a===b||!tracker.sectors.some(s=>s.id===a)||!tracker.sectors.some(s=>s.id===b))return tracker;
 return {...tracker,sectors:tracker.sectors.map(s=>{
  if(s.id!==a&&s.id!==b)return s;
  const other=s.id===a?b:a;
  return {...s,connections:on?unique([...s.connections,other]):s.connections.filter(id=>id!==other)};
 })};
}
export function removeSector(tracker:SectorTracker,id:string):SectorTracker{
 if(tracker.sectors.length<=1||!tracker.sectors.some(s=>s.id===id))return tracker;
 const sectors=tracker.sectors.filter(s=>s.id!==id).map(s=>({...s,connections:s.connections.filter(other=>other!==id)}));
 return {...tracker,sectors,activeId:tracker.activeId===id?sectors[0].id:tracker.activeId};
}
export function splitSector(tracker:SectorTracker,id:string):SectorTracker{
 const source=tracker.sectors.find(s=>s.id===id);
 if(!source||tracker.sectors.length>=100)return tracker;
 const copy:Sector={...source,id:newId(),name:(source.name+' (split)').slice(0,200),connections:[],events:source.events.map(e=>({...e,id:newId(),imports:[...e.imports],exports:[...e.exports]})),imports:[...source.imports],exports:[...source.exports],restrictedGoods:[...source.restrictedGoods]};
 let result:SectorTracker={...tracker,activeId:copy.id,sectors:[...tracker.sectors,copy]};
 for(const other of [...source.connections,source.id])result=connectSectors(result,copy.id,other,true);
 return result;
}
const join=(a:string,b:string)=>[a,b].filter(Boolean).join('\n\n');
// Keep the destination's status/defaults, preserve source context in GM notes.
// A hidden source never becomes public automatically through a merge.
export function mergeSectors(tracker:SectorTracker,targetId:string,sourceId:string):SectorTracker{
 const target=tracker.sectors.find(s=>s.id===targetId),source=tracker.sectors.find(s=>s.id===sourceId);
 if(!target||!source||targetId===sourceId)return tracker;
 const imports=unique([...target.imports,...source.imports.filter(id=>!target.exports.includes(id))]);
 const exports=unique([...target.exports,...source.exports.filter(id=>!target.imports.includes(id))]);
 const merged:Sector={...target,public:target.public&&source.public,statusKnown:target.statusKnown&&source.statusKnown,tradeKnown:target.tradeKnown&&source.tradeKnown,
  factions:join(target.factions,source.factions),secretFactions:join(target.secretFactions,source.secretFactions),
  locations:join(target.locations,source.locations),secretLocations:join(target.secretLocations,source.secretLocations),imports,exports,restrictedGoods:unique([...target.restrictedGoods,...source.restrictedGoods]),
  tradeNotes:join(target.tradeNotes,source.tradeNotes),publicNotes:join(target.publicNotes,source.publicNotes),
  notes:join(target.notes,join('Merged from '+source.name+' — '+source.identity+'; controller: '+(source.controller||'Unspecified')+'; '+source.political+' / '+source.economy+' / '+source.security+'.',source.notes)),
  events:[...target.events,...source.events.map(e=>({...e,id:newId()}))],connections:target.connections.filter(id=>id!==sourceId)};
 let result=removeSector(updateSector(tracker,merged),sourceId);
 for(const id of source.connections)if(id!==targetId)result=connectSectors(result,targetId,id,true);
 return {...result,activeId:targetId};
}
// Strict, versioned backups. Reject invalid files rather than silently replacing data.
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
const str=(v:unknown,max=100000):v is string=>typeof v==='string'&&v.length<=max;
const strings=(v:unknown,max=100):v is string[]=>Array.isArray(v)&&v.length<=max&&v.every(x=>str(x,200))&&new Set(v).size===v.length;
const goods=(v:unknown):v is string[]=>strings(v,tradeIds.size)&&v.every(id=>tradeIds.has(id));
const flag=(v:unknown)=>typeof v==='boolean';
const oneOf=(v:unknown,choices:readonly string[])=>typeof v==='string'&&choices.includes(v);
function eventValid(v:unknown):v is SectorEvent{
 return object(v)&&str(v.id,200)&&!!v.id&&str(v.name,200)&&oneOf(v.status,['Active','Resolved'])&&flag(v.public)&&str(v.date,200)&&str(v.expiry,200)&&str(v.summary)&&str(v.notes)&&goods(v.imports)&&goods(v.exports)&&!v.imports.some(id=>(v.exports as string[]).includes(id));
}
function sectorValid(v:unknown):v is Sector{
 return object(v)&&str(v.id,200)&&!!v.id&&str(v.name,200)&&str(v.identity)&&str(v.controller,200)&&flag(v.public)&&flag(v.controllerKnown)&&flag(v.statusKnown)&&flag(v.tradeKnown)&&
 oneOf(v.political,politicalStatuses)&&oneOf(v.security,securityStatuses)&&oneOf(v.economy,circumstances)&&
 ['factions','secretFactions','locations','secretLocations','tradeNotes','publicNotes','notes'].every(key=>str(v[key]))&&
 goods(v.imports)&&goods(v.exports)&&!v.imports.some(id=>(v.exports as string[]).includes(id))&&goods(v.restrictedGoods)&&strings(v.connections,100)&&
 Array.isArray(v.events)&&v.events.length<=1000&&v.events.every(eventValid)&&new Set(v.events.map(e=>e.id)).size===v.events.length;
}
export function parseTracker(v:unknown):SectorTracker{
 if(!object(v)||v.version!==1||!str(v.name,200)||!str(v.date,200)||!str(v.activeId,200)||!Array.isArray(v.sectors)||!v.sectors.length||v.sectors.length>100||!v.sectors.every(sectorValid))throw Error('Invalid or unsupported sector tracker backup.');
 const sectors=v.sectors;
 const ids=new Set(sectors.map(s=>s.id));
 if(ids.size!==sectors.length||!ids.has(v.activeId)||sectors.some(s=>s.connections.some(id=>id===s.id||!ids.has(id)||!sectors.find(other=>other.id===id)?.connections.includes(s.id))))throw Error('Invalid or inconsistent sector connections.');
 return {version:1,name:v.name,date:v.date,activeId:v.activeId,sectors};
}
export function loadTracker(storage:Pick<Storage,'getItem'>):{tracker:SectorTracker;warning:string}{
 try{const raw=storage.getItem(SECTOR_STORAGE_KEY);return {tracker:raw?parseTracker(JSON.parse(raw)):newTracker(),warning:''};}
 catch{return {tracker:newTracker(),warning:'Saved sectors could not be read. Saving is paused to protect the existing tracker; import a valid backup or explicitly enable saving.'};}
}
export function saveTracker(storage:Pick<Storage,'setItem'>,tracker:SectorTracker):boolean{
 try{parseTracker(tracker);storage.setItem(SECTOR_STORAGE_KEY,JSON.stringify(tracker));return true;}catch{return false;}
}
const names=(ids:string[])=>ids.map(id=>tradeNames.get(id)??id).join(', ')||'None specified';
// Explicit allowlist: never serialize sector objects or hidden event effects to a player handout.
export function trackerText(tracker:SectorTracker,player=false,factions?:FactionLibrary):string{
 const sectors=player?tracker.sectors.filter(s=>s.public):tracker.sectors;
 const visibleIds=new Set(sectors.map(s=>s.id));
 const connectionNames=(s:Sector)=>s.connections.filter(id=>visibleIds.has(id)).map(id=>sectors.find(other=>other.id===id)?.name).filter(Boolean).join(', ')||'None specified';
 const lines=[tracker.name,tracker.date,player?'GALACTIC SECTOR BRIEFING — PLAYER INFORMATION':'GALACTIC SECTOR TRACKER — GM ONLY'];
 for(const s of sectors){
  lines.push('',s.name,s.identity);
  if(!player||s.controllerKnown)lines.push('Controlling faction: '+(s.controller||'Unspecified'));
  if(!player||s.statusKnown)lines.push('Status: '+s.political+' · '+s.economy+' · '+s.security);
  if(s.factions)lines.push('Known factions: '+s.factions);
  if(factions){const linked=contextualFactionText(factions,{sectorId:s.id,sectorKnown:s.public},player);if(linked)lines.push(linked);}
  if(s.locations)lines.push('Notable locations: '+s.locations);
  lines.push('Connections: '+connectionNames(s));
  if(!player||s.tradeKnown){
   const market=player?s:regionalMarket(s);
   lines.push('Imports: '+names(market.imports),'Exports: '+names(market.exports),'Restricted trade: '+names(market.restrictedGoods));
   if(s.tradeNotes)lines.push('Trade notes: '+s.tradeNotes);
  }
  if(s.publicNotes)lines.push(s.publicNotes);
  if(!player){if(!s.public)lines.push('GM-only sector');if(s.secretFactions)lines.push('Secret factions: '+s.secretFactions);if(s.secretLocations)lines.push('Undiscovered locations: '+s.secretLocations);if(s.notes)lines.push('GM notes: '+s.notes);}
  for(const e of s.events.filter(e=>!player||e.public)){
   lines.push(e.status+' event: '+e.name,[e.date,e.expiry?'Expiry: '+e.expiry:''].filter(Boolean).join(' · '),e.summary);
   if(!player&&e.notes)lines.push('GM notes: '+e.notes);if((!player||s.tradeKnown)&&(e.imports.length||e.exports.length))lines.push('Market effect: demand '+names(e.imports)+'; supply '+names(e.exports));
  }
 }
 return lines.filter((line,i)=>line||i===0||lines[i-1]).join('\n');
}

export function operationSectorContext(tracker:SectorTracker,sector:Sector):{setting:string;circumstances:string;notes:string}{
 const connections=sector.connections.map(id=>tracker.sectors.find(s=>s.id===id)?.name).filter(Boolean).join(', ');
 const snapshot=trackerText({...tracker,sectors:[{...sector,connections:[]}],activeId:sector.id},false);
 return {setting:sector.name,circumstances:[sector.political,sector.economy,sector.security].join(' · '),notes:'Sector snapshot (GM-only; refresh manually when preparing later operations)\n'+snapshot+(connections?'\nConnected regions: '+connections:'')};
}
