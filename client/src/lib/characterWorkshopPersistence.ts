import { abilities, newBuild, freshId, type Build, type Scores, type Gear, type DroidPlan } from './characterWorkshop';
import { classes, weapons, armors, skills, talentTrees, forceAbilities, items, gadgets, armorModifications, weaponModifications, lightsaberStances, fightingStyles } from './gameData';
export const STORAGE_KEY='bb.character-workshop.v1';
export interface BuildLibrary {version:1; activeId:string; builds:Build[]}
export function newLibrary(): BuildLibrary {const b=newBuild();return {version:1,activeId:b.id,builds:[b]};}
const obj=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
const int=(v:unknown,min:number,max:number):v is number=>typeof v==='number'&&Number.isInteger(v)&&v>=min&&v<=max;
const str=(v:unknown,max=200):v is string=>typeof v==='string'&&v.length<=max;
const strings=(v:unknown,allowed:readonly string[],unique=true):v is string[]=>Array.isArray(v)&&v.length<=200&&v.every(x=>typeof x==='string'&&allowed.includes(x))&&(!unique||new Set(v).size===v.length);
const scores=(v:unknown,min:number,max:number):v is Scores=>obj(v)&&Object.keys(v).length===6&&abilities.every(a=>int(v[a],min,max));
const ids=(xs:readonly {id:string}[])=>xs.map(x=>x.id);
const skillNames=skills.map(s=>s.name);
const subclasses=classes.flatMap(c=>c.subclasses);
const gadgetIds=ids([...gadgets,...subclasses.flatMap(s=>[...(s.sniperGadgets??[]),...(s.operativeGadgets??[])])]);
const allocations=(v:unknown,allowed=gadgetIds):v is Record<string,number>=>obj(v)&&Object.keys(v).every(k=>allowed.includes(k)&&int(v[k],1,100));
const gear=(v:unknown,kind:'armor'|'weapon'):v is Gear=>obj(v)&&typeof v.id==='string'&&(!v.id||ids(kind==='armor'?armors:weapons).includes(v.id))&&strings(v.mods,ids(kind==='armor'?armorModifications:weaponModifications));
const droid=(v:unknown):v is DroidPlan=>obj(v)&&typeof v.chassis==='string'&&ids(subclasses.flatMap(s=>s.droidChassis??[])).includes(v.chassis)&&typeof v.weapon==='string'&&(!v.weapon||ids(weapons).includes(v.weapon))&&int(v.plating,0,3)&&allocations(v.gadgets,ids(gadgets))&&strings(v.skills,skillNames)&&scores(v.increases,0,8);
export function isBuild(v:unknown):v is Build {
  if(!obj(v)||!str(v.id)||!v.id||!str(v.name)||!str(v.notes,30000)||!int(v.level,1,18)||!scores(v.base,1,30)||!int(v.hpAdjustment,-500,500)||!int(v.baseSpeed,0,200))return false;
  const c=classes.find(c=>c.id===v.classId);if(!c||typeof v.subclassId!=='string'||(v.subclassId&&!c.subclasses.some(s=>s.id===v.subclassId)))return false;
  if(!obj(v.asi)||!Object.entries(v.asi).every(([k,x])=>['4','8','12','16'].includes(k)&&scores(x,0,2)))return false;
  if(!strings(v.skills,skillNames)||!strings(v.expertise,skillNames)||!str(v.style)||!['',...ids(fightingStyles),...lightsaberStances.map(s=>s.name)].includes(v.style)||!strings(v.talents,ids(talentTrees.flatMap(t=>t.tiers.flatMap(t=>t.options))))||!strings(v.force,ids(forceAbilities)))return false;
  if(!allocations(v.gadgets)||!allocations(v.inventory)||!obj(v.choices)||!Object.entries(v.choices).every(([k,x])=>{const s=subclasses.find(s=>s.id===k);return !!s&&strings(x,ids([...(s.commandoShots??[]),...(s.vanguardAbilities??[]),...(s.scoundrelPresents??[]),...(s.mercenaryAbilities??[]),...(s.marauderAbilities??[]),...(s.juggernautAbilities??[]),...(s.mutagenicAbilities??[])]));}))return false;
  return strings(v.overloads,ids(subclasses.flatMap(s=>s.mutagenicAbilities??[])))&&Array.isArray(v.droids)&&v.droids.length===2&&v.droids.every(droid)&&gear(v.armor,'armor')&&Array.isArray(v.weapons)&&v.weapons.length===2&&v.weapons.every(w=>gear(w,'weapon'))&&strings(v.items,ids(items)) ;
}
export function parseLibrary(value:unknown):BuildLibrary {
  if(obj(value)&&Array.isArray(value.builds)) value={...value,builds:value.builds.map(b=>obj(b)&&obj(b.armor)&&Array.isArray(b.armor.mods)&&b.armor.mods.includes("compression-frame")?{...b,armor:{...b.armor,mods:b.armor.mods.filter(m=>m!=="compression-frame")},notes:typeof b.notes==="string"?(b.notes+"\n[v0.3.63: retired Compression Frame removed; review armor configuration.]").slice(0,30000):b.notes}:b)};
  if(!obj(value)||value.version!==1||!Array.isArray(value.builds)||!value.builds.length||value.builds.length>200||!value.builds.every(isBuild)||new Set(value.builds.map(b=>b.id)).size!==value.builds.length||typeof value.activeId!=='string'||!value.builds.some(b=>b.id===value.activeId))throw new Error('Invalid or unsupported Character Workshop backup.');
  return {version:1,activeId:value.activeId,builds:value.builds};
}
export function loadLibrary(storage:Pick<Storage,'getItem'>):{library:BuildLibrary;warning:string} {try{const raw=storage.getItem(STORAGE_KEY);return {library:raw?parseLibrary(JSON.parse(raw)):newLibrary(),warning:''};}catch{return {library:newLibrary(),warning:'Stored builds could not be read. Automatic saving is paused to protect existing data. Export your new builds or explicitly enable saving.'};}}
export function saveLibrary(storage:Pick<Storage,'setItem'>,library:BuildLibrary):boolean {try{storage.setItem(STORAGE_KEY,JSON.stringify(library));return true;}catch{return false;}}
export function duplicateBuild(b:Build):Build{return {...JSON.parse(JSON.stringify(b)) as Build,id:freshId(),name:(b.name+' (copy)').slice(0,200)};}
export function importBuilds(current:BuildLibrary,value:unknown):BuildLibrary {const incoming=parseLibrary(value);if(current.builds.length+incoming.builds.length>200)throw new Error('The local library supports up to 200 builds.');const copies=incoming.builds.map(b=>({...b,id:freshId()}));return {version:1,activeId:copies[incoming.builds.findIndex(b=>b.id===incoming.activeId)].id,builds:[...current.builds,...copies]};}
