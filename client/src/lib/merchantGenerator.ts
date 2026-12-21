import { items, weapons, armors, weaponModifications, armorModifications, speeders, speederModules, ships, shipModules } from './gameData';

export const rarities = ['Common','Uncommon','Rare','Very Rare','Exceptional'] as const;
export type Rarity = typeof rarities[number];
export const locations = ['Remote outpost','Rural settlement','Agricultural world','Mining colony','Industrial center','Technology center','Research colony','Fuel refinery','Major city','Trade hub','Military installation','Criminal stronghold'] as const;
export const specialties = ['General goods','Arms & armor','Modifications','Medical','Technology','Commodities','Vehicles','Starships','Black market'] as const;
export const circumstances = ['Stable','Prosperous','Impoverished','At war','Blockaded','Recovering from disaster'] as const;
export const qualities = ['Small-time','Ordinary','Established','Exclusive'] as const;
// Sector settings are a snapshot: applying or refreshing them never regenerates stock.
export interface RegionalMarket { sectorId:string; sectorName:string; imports:string[]; exports:string[]; restrictedGoods:string[]; }
export interface PlanetMarket { planetId:string; planetName:string; sectorId:string; imports:string[]; exports:string[]; restrictedGoods:string[]; }
export type Config = { location:typeof locations[number]; specialty:typeof specialties[number]; circumstance:typeof circumstances[number]; quality:typeof qualities[number]; stockSize:number; demandSize:number; pricePercent:number; regionalMarket?:RegionalMarket; planetMarket?:PlanetMarket };
export const defaults:Config = {location:'Remote outpost',specialty:'General goods',circumstance:'Stable',quality:'Ordinary',stockSize:0,demandSize:0,pricePercent:100};
export type Kind = 'item'|'weapon'|'armor'|'weapon-mod'|'armor-mod'|'speeder'|'speeder-module'|'ship'|'ship-module';
export interface Merchandise { key:string; id:string; name:string; kind:Kind; category:string; basePrice:number; rarity:Rarity; restricted:boolean; contraband:boolean; trade:boolean; consumable:boolean; href:string; }
// Merchant-specific availability metadata; does not change the item's mechanical rules.
const exceptional = new Set(['heavy-beskar-armor','light-beskar-armor','crossguard-saber','disruptive-bolts','interdictor-field','frigate','heavy-freighter']);
const veryRare = new Set(['disruptor-rifle','sonic-cannon','blaster-cannon','auto-grenade-launcher','bowcaster','saberstaff','lightpike','composite-durasteel-armor','tractor-beam','offensive-ecm','defensive-ecm','corvette','trade-historical-artifacts','trade-rare-crystals','trade-restricted-technology','trade-stolen-intelligence','trade-smuggled-kyber']);
const restrictedIds = new Set(['spice','trade-tibanna-gas','land-mine','thermal-detonator','disruptor-rifle','auto-grenade-launcher','blaster-cannon','sonic-cannon','micro-grenade-launcher','disruptive-bolts','explosive-bolts','blank-code-cylinder','trade-restricted-technology','ion-cannon','concussion-missile-battery','light-missile-pod','turbolaser-battery','interdictor-field','offensive-ecm','corvette','frigate','tractor-beam']);
function classify(kind:Kind,id:string,p:number,category:string):Rarity {
  if(exceptional.has(id))return 'Exceptional';
  if(veryRare.has(id))return 'Very Rare';
  if(kind==='ship')return 'Rare';
  if(kind==='ship-module')return p>=90000?'Very Rare':p>=45000?'Rare':'Uncommon';
  if(kind==='speeder')return p>=15000?'Rare':'Uncommon';
  if(kind==='speeder-module')return p>=5000?'Rare':'Uncommon';
  if(kind==='weapon-mod'||kind==='armor-mod')return p>=8000?'Very Rare':p>=5000?'Rare':'Uncommon';
  if(category==='lightsaber')return 'Very Rare';
  if(kind==='weapon'||kind==='armor')return p>=8000?'Rare':p>=3500?'Uncommon':'Common';
  if(category==='Trade Goods')return p>=2000?'Rare':p>=1000?'Uncommon':'Common';
  if(id==='trade-death-sticks')return 'Uncommon';
  if(category==='Illicit'||id==='emergency-shield-generator'||id==='blank-code-cylinder')return 'Rare';
  return p>=3000?'Rare':p>=1000?'Uncommon':'Common';
}
function from(kind:Kind,rows:readonly {id:string;name:string;price?:number;cost?:number;category?:string;description?:string}[],path:string,category:string,query=''):Merchandise[]{
 return rows.flatMap(r=>{const p=r.price??r.cost;if(!p||p<=0)return [];const cat=r.category??category;return [{key:`${kind}:${r.id}`,id:r.id,name:r.name,kind,category:cat,basePrice:p,rarity:classify(kind,r.id,p,cat),restricted:restrictedIds.has(r.id)||cat==='Illicit',contraband:cat==='Illicit',trade:cat==='Trade Goods'||cat==='Illicit',consumable:/single-use|consumable/i.test(r.description??''),href:path+(query?`?${query}=${encodeURIComponent(r.id)}`:'')}];});
}
export const catalogue:readonly Merchandise[]=[...from('item',items,'/items','Items','item'),...from('weapon',weapons,'/weapons','Weapons','weapon'),...from('armor',armors,'/armor','Armor','armor'),...from('weapon-mod',weaponModifications,'/weapons','Weapon modifications','mod'),...from('armor-mod',armorModifications,'/armor','Armor modifications','mod'),...from('speeder',speeders,'/speeders','Speeders'),...from('speeder-module',speederModules,'/speeders','Speeder modules'),...from('ship',ships,'/ships','Starships'),...from('ship-module',shipModules,'/ships','Ship modules')];
export const byKey = new Map(catalogue.map(e=>[e.key,e]));
export const tradeCatalogue=catalogue.filter(e=>e.trade);
export const tradeIds=new Set(tradeCatalogue.map(e=>e.id));
// Everyday personal gear is assumed to be available at ordinary shops, not rolled
// as limited merchandise. Keep its canonical catalogue keys for reading old saves.
const routineIds = new Set(['medical-kit','commlink','firestarter','binoculars','flashlight','fibercord','handcuffs','signal-flare','goggles','clothes-normal','clothes-ragged','emergency-power-cell','portable-floodlight','collapsible-stretcher']);
export function isRoutineStock(e:Merchandise):boolean {return e.kind==='item'&&!e.trade&&!e.restricted&&routineIds.has(e.id);}
export const routineStock = catalogue.filter(isRoutineStock);
export const rollableCatalogue = catalogue.filter(e=>!isRoutineStock(e));
const routineKeys = new Set(routineStock.map(e=>e.key));
// Routine goods are implicit availability, never explicit stock, demand or orders.
export function withoutRoutineStock(m:Merchant):Merchant {
 return {...m,selling:m.selling.filter(l=>!routineKeys.has(l.key)),buying:m.buying.filter(l=>!routineKeys.has(l.key)).map(({key,price,locked})=>({key,price,locked})),orders:m.orders.filter(l=>!routineKeys.has(l.key))};
}
export const routineStockNote = 'Everyday gear is normally available at catalogue prices from ordinary shops without a stock roll. The GM may restrict availability or pricing in unusual circumstances. Listed stock is additional, limited merchandise; bulk trade lots, combat consumables and specialist gear still use the generated lists.';

const trade=(...ids:string[])=>ids.map(id=>`trade-${id}`);
const luxuryGoods=new Set(trade('luxury-goods','luxury-spirits','exotic-spices','historical-artifacts','fine-textiles'));
const essentialGoods=new Set(trade('agricultural-produce','processed-foodstuffs','water-reserves','medical-cargo','pharmaceutical-compounds'));
interface Profile { exports:string[]; imports:string[]; cap:number; }
const profile=(exports:string[],imports:string[],cap:number):Profile=>({exports,imports,cap});
export const profiles:Record<Config['location'],Profile>={
 'Remote outpost':profile(trade('raw-ore','agricultural-produce'),trade('processed-foodstuffs','water-reserves','medical-cargo','machine-components'),1),
 'Rural settlement':profile(trade('agricultural-produce','processed-foodstuffs','fine-textiles'),trade('machine-components','medical-cargo','fuel-cells'),1),
 'Agricultural world':profile(trade('agricultural-produce','processed-foodstuffs','water-reserves','exotic-spices'),trade('machine-components','microelectronics','industrial-chemicals'),2),
 'Mining colony':profile([...trade('raw-ore','precious-metals','rare-crystals','glitterstim','ryll'),'spice'],trade('processed-foodstuffs','water-reserves','medical-cargo','machine-components'),2),
 'Industrial center':profile(trade('refined-alloys','construction-materials','machine-components','industrial-chemicals'),trade('raw-ore','fuel-cells','microelectronics','tibanna-gas'),3),
 'Technology center':profile(trade('droid-components','microelectronics','scientific-instruments'),trade('refined-alloys','rare-crystals','industrial-chemicals'),3),
 'Research colony':profile(trade('scientific-instruments','pharmaceutical-compounds','medical-cargo'),trade('rare-crystals','microelectronics','water-reserves'),3),
 'Fuel refinery':profile(trade('fuel-cells','industrial-chemicals','tibanna-gas'),trade('raw-ore','machine-components','processed-foodstuffs'),2),
 'Major city':profile(trade('fine-textiles','luxury-spirits','luxury-goods','medical-cargo'),[...trade('exotic-spices','historical-artifacts','rare-crystals','death-sticks','glitterstim','ryll','forged-identities'),'spice'],3),
 'Trade hub':profile(trade('fine-textiles','processed-foodstuffs','fuel-cells'),trade('luxury-goods','precious-metals','droid-components','tibanna-gas'),3),
 'Military installation':profile(trade('machine-components','restricted-technology','fuel-cells'),trade('medical-cargo','processed-foodstuffs','refined-alloys','tibanna-gas'),3),
 'Criminal stronghold':profile([...trade('restricted-technology','luxury-spirits','historical-artifacts','death-sticks','stolen-droid-cores','forged-identities'),'spice'],trade('exotic-spices','precious-metals','microelectronics','glitterstim','ryll','stolen-intelligence','smuggled-kyber'),3),
};
// Planetary conditions override the selected location, which overrides broad regional trends.
export function tradeProfile(c:Config):Profile {
 const local=profiles[c.location], regional=c.regionalMarket, planet=c.planetMarket;
 const imports=new Set(regional?.imports??[]),exports=new Set(regional?.exports??[]);
 for(const layer of [local,planet]){
  if(!layer)continue;
  for(const id of layer.imports){exports.delete(id);imports.add(id);}
  for(const id of layer.exports){imports.delete(id);exports.add(id);}
 }
 return {cap:local.cap,exports:[...exports],imports:[...imports]};
}
function locallyProduced(id:string,c:Config):boolean{
 return !c.planetMarket?.imports.includes(id)&&(!!c.planetMarket?.exports.includes(id)||profiles[c.location].exports.includes(id));
}
export type Market = 'Surplus'|'Abundant'|'Normal'|'Scarce'|'Critical shortage';
export function marketFor(e:Merchandise,c:Config):Market {
 const p=tradeProfile(c);const need=p.imports.includes(e.id);const local=p.exports.includes(e.id);
 const relief=e.category==='Medical'||e.category==='Survival'||trade('medical-cargo','pharmaceutical-compounds','water-reserves','agricultural-produce','processed-foodstuffs','construction-materials').includes(e.id);
 const war=e.kind==='weapon'||e.kind==='armor'||e.category==='Grenade'||e.category==='Tactical'||e.category==='Medical'||trade('medical-cargo','fuel-cells','refined-alloys').includes(e.id);
 if(c.circumstance==='At war'&&war||c.circumstance==='Recovering from disaster'&&relief||c.circumstance==='Blockaded'&&!local&&e.trade)return 'Critical shortage';
 // An impoverished market does not generate demand for non-local luxuries,
 // even when those goods would normally be local imports.
 if(c.circumstance==='Impoverished'&&luxuryGoods.has(e.id)&&!locallyProduced(e.id,c))return 'Normal';
 if(c.circumstance==='Impoverished'&&essentialGoods.has(e.id)&&!local)return 'Scarce';
 if(need||c.circumstance==='Blockaded'&&!local||c.circumstance==='At war'&&e.trade&&!local)return 'Scarce';
 if(local)return 'Surplus';
 if(c.circumstance==='Prosperous'&&luxuryGoods.has(e.id))return 'Scarce';
 if(c.location==='Industrial center'&&(e.category==='Engineering'||e.kind==='speeder-module')||c.location==='Military installation'&&e.kind==='weapon'&&!e.restricted)return 'Abundant';
 return 'Normal';
}
const ranges:Record<Market,[[number,number],[number,number]]>={Surplus:[[60,85],[105,110]],Abundant:[[85,100],[105,115]],Normal:[[100,120],[110,125]],Scarce:[[125,160],[125,150]],'Critical shortage':[[160,225],[150,200]]};
export type Side='selling'|'buying'|'orders';
export interface DemandLine { key:string; price:number; locked:boolean; }
export interface Line extends DemandLine { quantity:number; }
export const demandRanges:Record<Config['quality'],[number,number]>={'Small-time':[4,6],Ordinary:[6,10],Established:[10,16],Exclusive:[12,18]};
export interface ProcurementOpportunity { offer:string; requirement:string; additionalPayment:string; complication:string; locked:boolean; }
export interface Merchant { id:string; name:string; notes:string; config:Config; selling:Line[]; buying:DemandLine[]; orders:Line[]; procurement?:ProcurementOpportunity; }
export const procurementChance=0.15;
// Context controls stock; selecting an unusual merchant represents finding a contact, not a guaranteed storefront.
export function dealerAccess(c:Config):string {
 if(c.specialty==='Black market')return 'Restricted contact';
 if(c.quality==='Exclusive')return profiles[c.location].cap<3?'Unusual contact (limited local stock)':'Exclusive contact';
 if(c.specialty==='Starships'&&!['Trade hub','Industrial center','Major city','Military installation','Technology center'].includes(c.location))return 'Unusual specialist contact';
 if(c.specialty==='General goods'||c.specialty==='Commodities')return 'Ordinary local merchant';
 return profiles[c.location].cap<2?'Specialist contact (limited local stock)':'Local specialist';
}
export const rarityCap=(c:Config)=>Math.min(profiles[c.location].cap,qualities.indexOf(c.quality)+(c.specialty==='General goods'?0:1));
function access(e:Merchandise,c:Config){
 if(e.contraband)return c.specialty==='Black market';
 if(e.id==='trade-tibanna-gas')return c.specialty==='Black market'||(['Fuel refinery','Industrial center','Trade hub','Military installation'].includes(c.location)&&['Commodities','Technology','Starships'].includes(c.specialty));
 return !e.restricted||c.specialty==='Black market'||c.location==='Military installation'&&['Arms & armor','Modifications','Starships','Technology'].includes(c.specialty);}
function fits(e:Merchandise,c:Config):number {
 const k=e.kind;const item=k==='item';const mod=k==='weapon-mod'||k==='armor-mod';const vehicle=k==='speeder'||k==='speeder-module';const ship=k==='ship'||k==='ship-module';
 switch(c.specialty){
 case 'General goods':return item?(e.trade?2:e.category==='Grenade'?1:5):k==='weapon'||k==='armor'?1:0;
 case 'Arms & armor':return k==='weapon'||k==='armor'?8:mod?3:item&&['Grenade','Tactical'].includes(e.category)?4:0;
 case 'Modifications':return mod?9:k==='weapon'||k==='armor'?1:0;
 case 'Medical':return item&&(e.category==='Medical'||trade('medical-cargo','pharmaceutical-compounds').includes(e.id))?10:item&&['Survival','Engineering'].includes(e.category)?1:0;
 case 'Technology':return item&&(['Engineering','Infiltration','Tool'].includes(e.category)||trade('droid-components','microelectronics','scientific-instruments','restricted-technology','tibanna-gas').includes(e.id))?6:mod?2:0;
 case 'Commodities':return e.trade?10:0;
 case 'Vehicles':return vehicle?10:item&&e.category==='Engineering'?2:0;
 case 'Starships':return ship?10:e.trade&&trade('fuel-cells','machine-components','refined-alloys','tibanna-gas').includes(e.id)?3:0;
 case 'Black market':return e.restricted?12:mod||k==='weapon'||k==='armor'||item&&(['Illicit','Infiltration','Trade Goods','Tactical'].includes(e.category))?3:0;
 }
}
// Dealers can source inputs and locally wanted cargo without having to stock those
// goods for retail sale. Buying preferences do not expand selling/order eligibility.
const demandInputs:Partial<Record<Config['specialty'],string[]>>={
 'Arms & armor':trade('refined-alloys','machine-components','microelectronics','industrial-chemicals'),
 'Modifications':trade('refined-alloys','machine-components','droid-components','microelectronics','rare-crystals'),
 'Medical':trade('medical-cargo','pharmaceutical-compounds','scientific-instruments','industrial-chemicals','microelectronics','water-reserves'),
 'Technology':trade('refined-alloys','machine-components','rare-crystals','industrial-chemicals','fuel-cells'),
 'Vehicles':trade('refined-alloys','machine-components','microelectronics','fuel-cells','droid-components','industrial-chemicals'),
 'Starships':trade('microelectronics','droid-components','construction-materials','industrial-chemicals'),
};
function demandFits(e:Merchandise,c:Config):number {
 return Math.max(fits(e,c),e.trade&&demandInputs[c.specialty]?.includes(e.id)?6:0,e.trade&&tradeProfile(c).imports.includes(e.id)?3:0,c.circumstance==='Impoverished'&&essentialGoods.has(e.id)&&!tradeProfile(c).exports.includes(e.id)?4:0);
}
// One roll per selling-list generation, not one roll per stock slot.
function exceptionalAccess(c:Config):boolean {return c.quality==='Exclusive'&&profiles[c.location].cap>=3&&c.specialty!=='General goods';}
export function exceptionalStockChance(c:Config):number {
 if(!exceptionalAccess(c)||!rollableCatalogue.some(e=>e.rarity==='Exceptional'&&access(e,c)&&fits(e,c)>0))return 0;
 return c.circumstance==='Prosperous'?0.20:c.circumstance==='Stable'?0.10:0.05;
}
export function eligible(e:Merchandise,c:Config,side:Side):boolean {
 if(isRoutineStock(e)||!access(e,c)||!(side==='buying'?demandFits(e,c):fits(e,c)))return false;
 if(e.trade&&(c.regionalMarket?.restrictedGoods.includes(e.id)||c.planetMarket?.restrictedGoods.includes(e.id)))return false;
 // Bulk trade lots are distinct from unwanted low-value personal equipment.
 if(c.circumstance==='Prosperous'&&side==='buying'&&!e.trade&&e.rarity==='Common')return false;
 // Impoverished markets can sell locally produced luxuries, but neither buy
 // them nor source new imported luxury stock/special orders.
 if(c.circumstance==='Impoverished'&&luxuryGoods.has(e.id)&&(side==='buying'||!locallyProduced(e.id,c)))return false;
 const r=rarities.indexOf(e.rarity);const cap=rarityCap(c);
 if(side==='orders')return r>=2&&r<=Math.min(4,cap+1)&&(r!==4||exceptionalAccess(c));
 // Exceptional stock is eligible only through the separate merchant-level chance.
 if(r===4)return side==='selling'&&exceptionalStockChance(c)>0;
 return r<=Math.min(3,cap+(side==='buying'?1:0));
}
const randInt=(r:()=>number,min:number,max:number)=>min+Math.floor(r()*(max-min+1));
export function seededRandom(seed:number):()=>number {let n=seed>>>0;return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296;};}
// Circumstances bias equipment selection without changing rarity ceilings.
export function circumstanceWeight(e:Merchandise,c:Config,side:Side):number {
 if(e.trade||side==='orders')return 1;
 if(c.circumstance==='Prosperous'&&side==='selling'&&(e.rarity==='Rare'||e.rarity==='Very Rare'))return 2;
 if(c.circumstance==='Impoverished'&&(e.rarity==='Common'||e.rarity==='Uncommon'))return 2;
 return 1;
}
function weight(e:Merchandise,c:Config,side:Side){const r=rarities.indexOf(e.rarity);const m=marketFor(e,c);const preference=side==='buying'?({Surplus:0.08,Abundant:0.5,Normal:1,Scarce:7,'Critical shortage':12})[m]:side==='orders'?1:({Surplus:9,Abundant:3,Normal:1,Scarce:0.32,'Critical shortage':0.12})[m];return (side==='buying'?demandFits(e,c):fits(e,c))*preference*[12,6,2,0.45,0.1][r]*(side==='buying'&&e.trade?2:1)*circumstanceWeight(e,c,side);}
export const stockRanges:Record<Config['quality'],[number,number]>={'Small-time':[3,6],Ordinary:[6,10],Established:[10,15],Exclusive:[8,12]};
export function stockSizeMultiplier(c:Config):number {return c.circumstance==='Prosperous'?1.25:c.circumstance==='Impoverished'?0.75:1;}
export function generatedStockSize(c:Config,r:()=>number):number {
 if(c.stockSize)return c.stockSize;
 const [min,max]=stockRanges[c.quality];
 return Math.max(1,Math.round(randInt(r,min,max)*stockSizeMultiplier(c)));
}
function quantity(e:Merchandise,c:Config,side:Exclude<Side,'buying'>,r:()=>number){if(side==='orders'||e.kind==='ship'||e.rarity==='Exceptional'||e.rarity==='Very Rare')return 1;
 const m=marketFor(e,c);let n=e.contraband?randInt(r,1,5):e.id==='trade-tibanna-gas'?randInt(r,2,10):e.trade?randInt(r,5,30):e.kind==='weapon'||e.kind==='weapon-mod'||e.kind==='armor-mod'?randInt(r,1,3):e.kind==='armor'||e.kind==='speeder'||e.kind==='ship-module'||e.kind==='speeder-module'?randInt(r,1,2):e.consumable?randInt(r,2,8):randInt(r,3,12);
 if(e.rarity==='Rare'&&!e.trade)n=1;
 if(side==='selling'&&(m==='Scarce'||m==='Critical shortage'||c.quality==='Small-time'))n=Math.max(1,Math.floor(n/2));
 return n;
}
const roundCredits=(n:number)=>Math.round(n/10)*10;
export function quote(e:Merchandise,c:Config,side:Side,r:()=>number){
 const [lo,hi]=ranges[marketFor(e,c)][side==='buying'?1:0];
 const raw=e.basePrice*randInt(r,lo,hi)*c.pricePercent*(side==='orders'?125:100)/1000000;
 // Round only generated quotes. Buying prices must still clear the 105% floor.
 const minimum=side==='buying'?Math.ceil(Math.max((e.basePrice+1)*100,e.basePrice*105)/1000)*10:10;
 return Math.max(minimum,roundCredits(raw));
}
function pick(pool:Merchandise[],c:Config,side:Side,r:()=>number){let total=pool.reduce((s,e)=>s+weight(e,c,side),0);let x=r()*total;return pool.find(e=>(x-=weight(e,c,side))<0)??pool[pool.length-1];}
export function generateSide(m:Merchant,side:Side,r:()=>number=Math.random):Merchant {
 m=withoutRoutineStock(m);
 const c=m.config;
 if(side==='buying'){
  const lines=m.buying.filter(l=>l.locked);
  const excluded=new Set([...lines,...m.selling,...m.orders].map(l=>l.key));
  const [min,max]=demandRanges[c.quality];const target=c.demandSize||randInt(r,min,max);
  const pool=rollableCatalogue.filter(e=>eligible(e,c,side)&&!excluded.has(e.key));
  while(lines.length<target&&pool.length){const e=pick(pool,c,side,r);pool.splice(pool.indexOf(e),1);lines.push({key:e.key,price:quote(e,c,side,r),locked:false});}
  return {...m,buying:lines};
 }
 const keep=m[side].filter(l=>l.locked);
 const excluded=new Set([...keep,...m.buying,...m[side==='selling'?'orders':'selling']].map(l=>l.key));
 const target=side==='orders'?randInt(r,1,3):generatedStockSize(c,r);
 let pool=rollableCatalogue.filter(e=>eligible(e,c,side)&&!excluded.has(e.key));const lines=[...keep];
 if(side==='selling'){
  const rare=pool.filter(e=>e.rarity==='Exceptional');pool=pool.filter(e=>e.rarity!=='Exceptional');
  if(lines.length<target&&rare.length&&!keep.some(l=>byKey.get(l.key)?.rarity==='Exceptional')&&r()<exceptionalStockChance(c)){
   const e=pick(rare,c,side,r);const price=quote(e,c,side,r);
   lines.push({key:e.key,price,quantity:1,locked:false});
  }
 }
 while(lines.length<target&&pool.length){const e=pick(pool,c,side,r);pool.splice(pool.indexOf(e),1);const price=quote(e,c,side,r);
 lines.push({key:e.key,price,quantity:quantity(e,c,side,r),locked:false});}
 return {...m,[side]:lines};
}
// An opportunity is a proposal, not a transaction or a new source of stock.
const procurementServices:Record<Config['specialty'],string>={
 'General goods':'Arrange a delivery of otherwise unavailable merchandise through the merchant’s supplier network.',
 'Arms & armor':'Access to a specialist armorer or weaponsmith to restore recovered equipment.',
 'Modifications':'Access to specialist facilities for installing or restoring recovered Modifications.',
 'Medical':'Access to a specialist medical supplier for an otherwise unavailable consignment.',
 'Technology':'Access to a technical workshop for restoring recovered equipment.',
 'Commodities':'Arrange a future consignment of locally sourced Trade Goods on negotiated terms.',
 'Vehicles':'Access to a speeder workshop for restoring a recovered vehicle or Module.',
 'Starships':'Arrange a shipyard appointment for restoring a recovered starship or Module.',
 'Black market':'An introduction to an otherwise inaccessible black-market supplier; normal acquisition restrictions still apply.',
};
const recoveryServices:Partial<Record<Config['specialty'],string>>={
 'Arms & armor':procurementServices['Arms & armor'],Modifications:procurementServices.Modifications,Technology:procurementServices.Technology, Vehicles:procurementServices.Vehicles,Starships:procurementServices.Starships,
};
const cr=(n:number)=>n.toLocaleString('en-US')+' cr';
export function removeProcurement(m:Merchant):Merchant {const {procurement:_,...rest}=m;return rest;}
export function generateProcurement(m:Merchant,r:()=>number=Math.random):Merchant {
 if(m.procurement?.locked)return m;
 const c=m.config;
 const choose=<T>(items:readonly T[]):T=>items[Math.floor(r()*items.length)]!;
 // Only reference a currently eligible special order. A proposal never adds one.
 const orders=m.orders.filter(l=>l.quantity>0&&eligible(byKey.get(l.key)!,c,'orders')&&!m.selling.some(s=>s.key===l.key)&&!m.buying.some(b=>b.key===l.key));
 const order=orders.length?choose(orders):undefined;
 const item=order?byKey.get(order.key):undefined;
 const offer=item?'Arrange the listed special order for one '+item.name+(item.trade?' trade lot':'')+'.':procurementServices[c.specialty];
 const listedPayment=order?cr(order.price)+' at the quoted special-order price (GM may negotiate a discount).':'GM determines the remaining cost, if any.';
 const unavailable=new Set([...m.selling,...m.orders].map(l=>l.key));
 const needs=rollableCatalogue.filter(e=>e.trade&&eligible(e,c,'buying')&&!unavailable.has(e.key));
 const wanted=needs.filter(e=>m.buying.some(l=>l.key===e.key));
 const cargoPool=wanted.length?wanted:needs;
 const cargo=cargoPool.length?pick(cargoPool,c,'buying',r):undefined;
 const cargoValue=cargo?(m.buying.find(l=>l.key===cargo.key)?.price??quote(cargo,c,'buying',r)):0;
 const proposals:ProcurementOpportunity[]=[];
 const add=(fields:Omit<ProcurementOpportunity,'locked'>)=>proposals.push({...fields,locked:false});
 // Barter is an alternative to the quoted price, not a second payment or automatic sale.
 if(cargo&&(!order||cargoValue<=order.price)){
  const lots=order?randInt(r,1,Math.min(4,Math.floor(order.price/cargoValue))):randInt(r,1,3);
  const payment=order?cr(Math.max(0,roundCredits(order.price-cargoValue*lots)))+' remaining after the agreed barter credit.':'GM determines the remaining cost after agreeing the cargo’s barter value.';
  const shipment='Deliver '+lots+' '+(lots===1?'lot':'lots')+' of '+cargo.name;
  add({offer,requirement:shipment+' as part payment, not a separate sale.',additionalPayment:payment,complication:'The merchant needs these goods to obtain the necessary materials or secure a supplier agreement.'});
  if(item&&['weapon','armor','weapon-mod','armor-mod','speeder-module','ship-module'].includes(item.kind)&&!cargo.contraband&&demandInputs[c.specialty]?.includes(cargo.id)){
   add({offer:'Arrange specialist manufacture or sourcing of the listed '+item.name+' special order.',requirement:shipment+' as agreed restoration or manufacturing materials, or as barter for suitable parts.',additionalPayment:payment,complication:'A specialist can obtain the equipment, but requires suitable components. The GM determines whether the offered cargo can be used directly.'});
  }
 }
 add({offer,requirement:'Arrange collection or delivery from a supplier the merchant identifies.',additionalPayment:listedPayment,complication:['Remote outpost','Rural settlement','Agricultural world','Mining colony'].includes(c.location)?'Local freight service is infrequent; the party must arrange transport and a safe return.':'The supplier cannot commit to a delivery date; the party must arrange transport or negotiate collection.'});
 if(['At war','Blockaded','Recovering from disaster'].includes(c.circumstance)){
  add({offer,requirement:'Recover a delayed or missing consignment, or arrange an alternative delivery route.',additionalPayment:listedPayment,complication:c.circumstance==='Blockaded'?'The normal freight route is closed by a blockade.':c.circumstance==='At war'?'Conflict has disrupted the merchant’s regular supply route.':'Local infrastructure and transport links have been disrupted.'});
 }
 if((item?.restricted||c.specialty==='Black market'||c.location==='Military installation')){
  add({offer,requirement:'Obtain the appropriate authorization or introduction to the supplier.',additionalPayment:listedPayment,complication:'The merchant has a contact but cannot secure the necessary access on the party’s behalf. The GM determines which permits or faction connections are required.'});
 }
 const recovery=recoveryServices[c.specialty];
 if(recovery){
  add({offer:recovery,requirement:'Recover the damaged equipment or Module and suitable replacement components.'+(cargo&&!cargo.contraband?' The merchant is also seeking '+cargo.name+' for potential barter.':''),additionalPayment:'GM determines the restoration cost after inspecting the equipment and materials.',complication:'The facilities are available, but the merchant cannot source all the replacement parts or recover the original asset.'});
 }
 const procurement=choose(proposals);
 return {...m,procurement};
}
export function rollProcurement(m:Merchant,r:()=>number=Math.random):Merchant {
 if(m.procurement?.locked)return m;
 return r()<procurementChance?generateProcurement(m,r):removeProcurement(m);
}
export const newId=()=>globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`;
export function newMerchant(config:Config=defaults):Merchant {return {id:newId(),name:'Unnamed merchant',notes:'',config:{...config},selling:[],buying:[],orders:[]};}
export function generateMerchant(m:Merchant,r:()=>number=Math.random){const locked={...m,selling:m.selling.filter(l=>l.locked),buying:m.buying.filter(l=>l.locked),orders:m.orders.filter(l=>l.locked)};return rollProcurement(generateSide(generateSide(generateSide(locked,'selling',r),'orders',r),'buying',r),r);}
export function merchantWarnings(m:Merchant):string[]{const warnings:string[]=[];for(const l of m.buying){const e=byKey.get(l.key)!;if(l.price<=e.basePrice)warnings.push(`${e.name}: buying offer does not exceed base value. Regenerate unlocked demand or adjust manually.`);if([...m.selling,...m.orders].some(s=>s.key===l.key&&s.price<=l.price))warnings.push(`${e.name}: buying offer equals or exceeds selling price. Review to prevent immediate resale profit.`);}for(const s of ['selling','buying','orders'] as const){const n=m[s].filter(l=>!eligible(byKey.get(l.key)!,m.config,s)).length;if(n)warnings.push(`${n} ${s} entr${n===1?'y':'ies'} outside current context (manual or locked).`);}if(m.orders.some(l=>m.selling.some(s=>s.key===l.key)))warnings.push('Some special orders are also in stock. Review availability.');if(m.config.stockSize&&m.selling.length!==m.config.stockSize)warnings.push('Stock count differs from requested size; eligible stock may be limited or locked.');if(m.config.demandSize&&m.buying.length!==m.config.demandSize)warnings.push('Demand count differs from requested size; eligible demand may be limited or locked.');return warnings;}
export function merchantText(m:Merchant){
 m=withoutRoutineStock(m);
 const label=(l:DemandLine)=>{const e=byKey.get(l.key)!;return e.name+(e.contraband?' (contraband)':e.restricted?' (restricted)':'');};
 const price=(l:DemandLine)=>l.price.toLocaleString('en-US')+' cr per '+(byKey.get(l.key)!.trade?'lot':'item');
 const stock=(l:Line)=>label(l)+' — '+l.quantity+' '+(byKey.get(l.key)!.trade?'lot(s)':'available')+' @ '+price(l);
 return [m.name,`${m.config.location} · ${m.config.specialty} · ${m.config.circumstance} · ${m.config.quality}`,m.notes,routineStockNote,...(m.config.circumstance==='Prosperous'?['Prosperous: generated stock has 25% more entries, higher-end equipment is favored and Common personal equipment is not normally wanted. Trade goods remain eligible.']:m.config.circumstance==='Impoverished'?['Impoverished: generated stock has 25% fewer entries, cheaper equipment is favored, non-local luxuries are not stocked or ordered, and luxury goods are not normally wanted. Essential imports are especially desirable.']:[]),'','SELLING TO PLAYERS',...m.selling.map(stock),'','BUYING FROM PLAYERS',...m.buying.map(l=>label(l)+' — '+price(l)),'','SPECIAL ORDERS (delivery time set by GM)',...m.orders.map(stock),...(m.procurement?['','PROCUREMENT OPPORTUNITY (subject to GM approval)','Offer: '+m.procurement.offer,'Requirement: '+m.procurement.requirement,'Additional payment: '+m.procurement.additionalPayment,'Complication: '+m.procurement.complication]:[]),'Selling stock and special-order quantities are limited. Wanted goods have no tracked purchase quantity; unusually large sales and ordinary resale are GM discretion. Trade goods are priced per lot and may be used for barter or GM-approved restoration materials.'].join('\n');
}
