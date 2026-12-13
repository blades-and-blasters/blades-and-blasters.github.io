import { byKey, locations, specialties, circumstances, qualities, newId, newMerchant, generateMerchant, withoutRoutineStock, type Config, type Line, type Merchant } from './merchantGenerator';
export const STORAGE_KEY='bb.merchants.v1';
export interface Library {version:1; activeId:string; merchants:Merchant[]}
const object=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const int=(x:unknown,min:number,max:number):x is number=>typeof x==='number'&&Number.isSafeInteger(x)&&x>=min&&x<=max;
const text=(x:unknown,max:number):x is string=>typeof x==='string'&&x.length<=max;
const oneOf=(x:unknown,values:readonly string[])=>typeof x==='string'&&values.includes(x);
export function isConfig(x:unknown):x is Config {return object(x)&&oneOf(x.location,locations)&&oneOf(x.specialty,specialties)&&oneOf(x.circumstance,circumstances)&&oneOf(x.quality,qualities)&&int(x.stockSize,0,40)&&int(x.demandSize,0,40)&&int(x.pricePercent,25,300);}
export function isLine(x:unknown):x is Line {return object(x)&&typeof x.key==='string'&&byKey.has(x.key)&&int(x.quantity,0,10000)&&int(x.price,1,1000000000)&&typeof x.locked==='boolean';}
function lines(x:unknown):x is Line[]{return Array.isArray(x)&&x.length<=100&&x.every(isLine)&&new Set(x.map(l=>l.key)).size===x.length;}
export function isMerchant(x:unknown):x is Merchant {return object(x)&&text(x.id,200)&&!!x.id&&text(x.name,200)&&text(x.notes,20000)&&isConfig(x.config)&&lines(x.selling)&&lines(x.buying)&&lines(x.orders);}
export function parseLibrary(x:unknown):Library {if(!object(x)||x.version!==1||!Array.isArray(x.merchants)||!x.merchants.length||x.merchants.length>200||!x.merchants.every(isMerchant)||new Set(x.merchants.map(m=>m.id)).size!==x.merchants.length||!x.merchants.some(m=>m.id===x.activeId))throw Error('Invalid or unsupported merchant backup. Existing records have not been changed.');return {version:1,activeId:x.activeId as string,merchants:x.merchants.map(withoutRoutineStock)};}
export function newLibrary():Library {const m=generateMerchant({...newMerchant(),name:'Frontier exchange'});return {version:1,activeId:m.id,merchants:[m]};}
export function loadLibrary(storage:Pick<Storage,'getItem'>):{library:Library;warning:string}{try{const raw=storage.getItem(STORAGE_KEY);return {library:raw?parseLibrary(JSON.parse(raw)):newLibrary(),warning:''};}catch{return {library:newLibrary(),warning:'Saved merchants could not be read. Automatic saving is paused to protect existing data. Export a backup or explicitly enable saving.'};}}
export function saveLibrary(storage:Pick<Storage,'setItem'>,library:Library):boolean{try{storage.setItem(STORAGE_KEY,JSON.stringify(library));return true;}catch{return false;}}
export function importMerchants(current:Library,x:unknown):Library{const incoming=parseLibrary(x);if(current.merchants.length+incoming.merchants.length>200)throw Error('A library can contain up to 200 merchants.');const copies=incoming.merchants.map(m=>({...m,id:newId()}));return {...current,merchants:[...current.merchants,...copies],activeId:copies[incoming.merchants.findIndex(m=>m.id===incoming.activeId)].id};}
