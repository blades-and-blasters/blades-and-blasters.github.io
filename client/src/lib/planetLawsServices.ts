import type { Planet, Archetype } from './planetGenerator';
import type { Sector } from './sectorTracker';
import { newId } from './merchantGenerator';

export const legalEnvironments=['Lawless','Permissive','Regulated','Restrictive','Authoritarian'] as const;
export type LegalEnvironment=typeof legalEnvironments[number];
export const legalDescriptions:Record<LegalEnvironment,string>={
 Lawless:'No consistently effective planetary authority. Settlements, factions and private interests enforce their own rules.',
 Permissive:'Few routine restrictions. Local authorities generally intervene when someone causes harm or disrupts public order.',
 Regulated:'Established law and reliable local enforcement. Permits and inspections are normal for sensitive activities.',
 Restrictive:'Frequent inspections, controls on movement and equipment, and limited tolerance for unauthorized activity.',
 Authoritarian:'Pervasive controls and close scrutiny by the ruling authority. Unauthorized activity can have serious consequences.'
};
export const lawCategories=['Personal weapons','Military weapons & explosives','Lightsabers','Armor','Force use','Droids','Surveillance','Slicing','Controlled substances','Restricted trade','Immigration','Customs','Vehicle operation','Starship operation','Salvage'] as const;
export const regulationStatuses=['Unrestricted','Regulated','Permit required','Restricted to authorized personnel','Prohibited','No established law'] as const;
export type RegulationStatus=typeof regulationStatuses[number];
export type Regulation={category:typeof lawCategories[number];status:RegulationStatus;detail:string;public:boolean;notes:string};
export type SpecialLaw={id:string;name:string;description:string;public:boolean;notes:string};
export type PlanetLaws={environment:LegalEnvironment;public:boolean;notes:string;regulations:Regulation[];special:SpecialLaw[]};
export const serviceCategories=['Medical care','Mechanical workshops','Shipyards','Starports','Lodging','Warehousing','Local transport','Communications','Information brokers','Financial services','Government offices','Black market','Research facilities','Salvage yards','Industrial fabrication'] as const;
export type ServiceCategory=typeof serviceCategories[number];
export const serviceQualities=['Basic','Standard','Advanced','Exceptional'] as const;
export const serviceAvailability=['Readily available','Limited','Appointment required','Restricted access','Underground','Temporarily unavailable'] as const;
export type PlanetFacility={id:string;name:string;location:string;category:ServiceCategory;quality:typeof serviceQualities[number];availability:typeof serviceAvailability[number];owner:string;specialties:string;requirements:string;public:boolean;notes:string};
const pick=<T>(a:readonly T[],r:()=>number)=>a[Math.floor(r()*a.length)]!;
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
const sample=<T>(a:readonly T[],n:number,r:()=>number)=>{const pool=[...a],out:T[]=[];while(out.length<n&&pool.length)out.push(pool.splice(Math.floor(r()*pool.length),1)[0]!);return out;};
export const newSpecialLaw=():SpecialLaw=>({id:newId(),name:'New local law',description:'',public:false,notes:''});
export const newFacility=(category:ServiceCategory='Medical care'):PlanetFacility=>({id:newId(),name:'New facility',location:'',category,quality:'Basic',availability:'Limited',owner:'',specialties:'',requirements:'',public:false,notes:''});
const lawLevels:Record<typeof lawCategories[number],readonly RegulationStatus[]>={
 'Personal weapons':['Unrestricted','Unrestricted','Regulated','Permit required','Restricted to authorized personnel'],
 'Military weapons & explosives':['Unrestricted','Permit required','Restricted to authorized personnel','Restricted to authorized personnel','Prohibited'],
 'Lightsabers':['Unrestricted','Unrestricted','Regulated','Permit required','Restricted to authorized personnel'],
 'Armor':['Unrestricted','Unrestricted','Unrestricted','Regulated','Permit required'],
 'Force use':['Unrestricted','Unrestricted','Regulated','Permit required','Restricted to authorized personnel'],
 'Droids':['Unrestricted','Unrestricted','Regulated','Regulated','Permit required'],
 'Surveillance':['Unrestricted','Regulated','Permit required','Restricted to authorized personnel','Restricted to authorized personnel'],
 'Slicing':['Unrestricted','Regulated','Permit required','Restricted to authorized personnel','Restricted to authorized personnel'],
 'Controlled substances':['Unrestricted','Regulated','Permit required','Prohibited','Prohibited'],
 'Restricted trade':['Unrestricted','Regulated','Permit required','Restricted to authorized personnel','Prohibited'],
 'Immigration':['Unrestricted','Unrestricted','Regulated','Permit required','Restricted to authorized personnel'],
 'Customs':['Unrestricted','Regulated','Regulated','Permit required','Restricted to authorized personnel'],
 'Vehicle operation':['Unrestricted','Unrestricted','Regulated','Permit required','Permit required'],
 'Starship operation':['Unrestricted','Regulated','Permit required','Permit required','Restricted to authorized personnel'],
 'Salvage':['Unrestricted','Unrestricted','Regulated','Permit required','Restricted to authorized personnel']
};
const specialByWorld:Record<Archetype,[string,string]>={
 Temperate:['Protected agricultural land','Landing, off-road driving and excavation on cultivated land require the landholder’s consent.'],
 Desert:['Water reserves','Access to settlement water reserves is controlled; unauthorized extraction can result in penalties.'],
 Frozen:['Shelter access','Remote expeditions must register their destination and have an emergency shelter plan.'],
 Forest:['Protected canopy','Clearing landing sites and harvesting native flora require local permission.'],
 Wetlands:['Protected waterways','Large vehicles may only use designated tracks or waterways unless authorized.'],
 Oceanic:['Marine traffic','Vessels must use designated approaches around inhabited platforms and shipping lanes.'],
 Industrial:['Industrial safety zones','Entry to active production and hazardous material facilities requires site authorization.'],
 Urban:['Controlled transit corridors','Vehicles and starships must use designated lanes, landing sites and loading areas.'],
 Volcanic:['Geothermal exclusion zones','Travel through marked unstable geothermal areas requires local authorization.'],
 Barren:['Life-support infrastructure','Tampering with settlement seals, air systems or common life-support equipment is a serious offense.']
};
export function generatePlanetLaws(p:Planet,sector?:Sector,r:()=>number=Math.random):PlanetLaws{
 let level=p.security==='Lawless'?0:p.security==='Dangerous'?1:p.security==='Secure'?2:p.security==='Active combat'?3:2;
 if(p.security!=='Lawless'){
  if(p.population==='Scattered settlements'||p.population==='Sparse')level--;
  if(p.archetype==='Urban'||p.location==='Military installation')level++;
  if(p.economy==='At war'||p.economy==='Blockaded')level=Math.max(3,level);
  if(sector?.political==='Occupied')level=Math.max(3,level+1);
  else if(sector?.political==='Fragmented')level--;
  if(r()<.18)level+=r()<.5?-1:1;
  level=clamp(level,1,4);
 }
 const environment=legalEnvironments[level]!;
 const known=p.statusKnown&&(!sector||sector.public&&sector.statusKnown);
 const regulations=lawCategories.map(category=>({category,status:level===0?'No established law' as const:lawLevels[category][level]!,detail:category==='Restricted trade'&&p.restrictedGoods.length?'Review the planet’s restricted trade lots and local customs requirements.':'',public:known,notes:''}));
 const candidates:[string,string][]=[specialByWorld[p.archetype]];
 if(p.economy==='Blockaded'||p.economy==='At war')candidates.push(['Emergency movement controls','Cargo, landing and travel beyond designated areas may require clearance from local authorities.']);
 if(p.economy==='Recovering from disaster')candidates.push(['Reconstruction zones','Entry to cordoned areas and removal of reconstruction materials require permission.']);
 if(p.economy==='Impoverished')candidates.push(['Essential stock safeguards','Bulk removal of emergency food, water or medical reserves requires local approval.']);
 if(p.location==='Military installation')candidates.push(['Military security perimeter','Access to protected installations and recording their activities are restricted.']);
 if(p.events.some(e=>e.public&&e.status==='Active'&&/security|quarantine|blockade|restricted shipping/i.test(e.name)))candidates.push(['Temporary inspection orders','Local authorities may inspect cargo and equipment at designated checkpoints.']);
 const special=level===0?[]:sample(candidates,Math.min(3,(r()<.2?0:1)+Math.max(0,candidates.length-1)),r).map(([name,description])=>({...newSpecialLaw(),name,description,public:known}));
 return {environment,public:known,notes:'',regulations,special};
}
const specialist:Record<Archetype,ServiceCategory[]>={
 Temperate:['Warehousing','Local transport','Mechanical workshops'],
 Desert:['Mechanical workshops','Salvage yards','Warehousing'],
 Frozen:['Research facilities','Mechanical workshops'],
 Forest:['Research facilities','Local transport'],
 Wetlands:['Local transport','Research facilities','Mechanical workshops'],
 Oceanic:['Shipyards','Warehousing','Local transport'],
 Industrial:['Industrial fabrication','Shipyards','Mechanical workshops','Warehousing','Salvage yards'],
 Urban:['Financial services','Government offices','Information brokers','Shipyards','Warehousing','Local transport'],
 Volcanic:['Industrial fabrication','Salvage yards','Mechanical workshops'],
 Barren:['Mechanical workshops','Salvage yards','Communications']
};
const facilityNames:Record<ServiceCategory,readonly string[]>={
 'Medical care':['Medical Centre','Clinic','Medical Station'],
 'Mechanical workshops':['Repair Works','Machine Shop','Technical Workshop'],
 Shipyards:['Shipyard','Orbital Repair Dock','Vessel Service Yard'],
 Starports:['Landing Port','Transit Terminal','Starport'],
 Lodging:['Guesthouse','Rest Lodge','Habitation Inn'],
 Warehousing:['Freight Depot','Cargo Warehouse','Storage Terminal'],
 'Local transport':['Transit Cooperative','Shuttle Services','Transit Depot'],
 Communications:['Relay Station','Communications Office','Comms Centre'],
 'Information brokers':['Information Exchange','Private Inquiry Office','Independent Broker'],
 'Financial services':['Credit Exchange','Finance Office','Trade Bank'],
 'Government offices':['Administrative Office','Permit Bureau','Local Registry'],
 'Black market':['Backroom Exchange','Unregistered Supply Hub','Independent Broker'],
 'Research facilities':['Research Station','Field Laboratory','Survey Institute'],
 'Salvage yards':['Reclamation Yard','Salvage Depot','Recovery Works'],
 'Industrial fabrication':['Fabrication Works','Manufacturing Plant','Precision Foundry']
};
const facilityWork:Record<ServiceCategory,string>={
 'Medical care':'Injury treatment and medical assessment', 'Mechanical workshops':'Equipment and speeder repair', Shipyards:'Starship maintenance and structural repairs',Starports:'Landing, docking and departure services',Lodging:'Accommodation and sheltered rest',Warehousing:'Cargo storage and handling','Local transport':'Local passenger and freight transport',Communications:'Message transmission and network access','Information brokers':'Local contacts, rumors and leads','Financial services':'Credit exchange and commercial services','Government offices':'Registration, permits and official inquiries','Black market':'Discreet introductions and restricted acquisitions','Research facilities':'Specialist analysis and local research','Salvage yards':'Recovered components and reclamation','Industrial fabrication':'Components, machining and fabrication'
};
export function generatePlanetFacilities(p:Planet,laws:PlanetLaws,sector?:Sector,r:()=>number=Math.random):PlanetFacility[]{
 const remote=p.population==='Sparse'||p.population==='Scattered settlements';
 const developed=p.archetype==='Urban'||p.archetype==='Industrial'||p.population==='Planetwide metropolis'||p.population==='Dense';
 const poor=p.economy==='Impoverished',rich=p.economy==='Prosperous',disrupted=['At war','Blockaded','Recovering from disaster'].includes(p.economy);
 const cats=new Set<ServiceCategory>(['Lodging','Starports','Mechanical workshops','Medical care']);
 const extra=remote?1:developed?4:2;
 for(const cat of sample(specialist[p.archetype],extra,r))cats.add(cat);
 if(p.archetype==='Industrial'){cats.add('Industrial fabrication');cats.add('Shipyards');}
 if(p.location==='Research colony')cats.add('Research facilities');
 if(['Trade hub','Major city'].includes(p.location)){cats.add('Warehousing');cats.add('Local transport');cats.add('Financial services');}
 if(p.location==='Military installation')cats.add('Government offices');
 if(!remote||r()<.45)cats.add('Communications');
 if(laws.environment!=='Lawless'&&!remote)cats.add('Government offices');
 if(developed||(!remote&&rich))for(const cat of sample(['Information brokers','Financial services','Local transport','Warehousing'] as const,2,r))cats.add(cat);
 const blackChance=(p.security==='Lawless'||p.location==='Criminal stronghold') ? .8 : (disrupted||laws.environment==='Restrictive'||laws.environment==='Authoritarian') ? .35 : developed ? .22 : remote ? .08 : .14;
 if(r()<blackChance)cats.add('Black market');
 const known=p.statusKnown&&(!sector||sector.public&&sector.statusKnown);
 return [...cats].map(category=>{
  const underground=category==='Black market',specialized=specialist[p.archetype].includes(category)||category==='Research facilities'&&p.location==='Research colony';
  let q=poor?0:remote?0:1;
  if(rich)q++;if(specialized&&!poor&&r()<.65)q++;if(!poor&&!remote&&r()<.17)q++;
  if(disrupted&&r()<.45)q--;q=clamp(q,0,2);
  if(rich&&developed&&specialized&&r()<.10)q=3;
  let availability:PlanetFacility['availability']=remote||poor?'Limited':'Readily available';
  if(disrupted)availability=r()<.15?'Temporarily unavailable':r()<.6?'Limited':'Appointment required';
  if(availability!=='Temporarily unavailable'&&(category==='Research facilities'||category==='Government offices'))availability=laws.environment==='Authoritarian'||p.location==='Military installation'?'Restricted access':'Appointment required';
  if(underground)availability='Underground';
  const settlement=pick(p.pois.filter(x=>x.public&&/settlement|port|city|market|station|installation|trade|industry|extraction/i.test(x.kind)).map(x=>x.name).concat(remote?'Main settlement / outpost':'Main settlement'),r);
  return {...newFacility(category),name:(p.name+' '+pick(facilityNames[category],r)).slice(0,200),location:settlement,quality:serviceQualities[q]!,availability,owner:category==='Government offices'?p.controller:'',specialties:facilityWork[category],requirements:availability==='Restricted access'?'Local authorization or an approved introduction.':availability==='Appointment required'?'Arrange access in advance.':underground?'A trusted contact or introduction.':availability==='Temporarily unavailable'?'Confirm when service resumes.':'',public:known&&!underground};
 });
}
export function withPlanetLawsServices(p:Planet,sector?:Sector,r:()=>number=Math.random):Planet{
 const laws=p.laws??generatePlanetLaws(p,sector,r);
 return {...p,laws,facilities:p.facilities??generatePlanetFacilities(p,laws,sector,r)};
}
export function planetLawsServicesText(p:Planet,player=false):string{
 const l=p.laws;
 const lines:string[]=[];
 if(l){
  const rules=l.regulations.filter(x=>!player||x.public),special=l.special.filter(x=>!player||x.public);
  if(!player||l.public||rules.length||special.length){
   lines.push('LOCAL LAWS');
   if(!player||l.public)lines.push(l.environment+' — '+legalDescriptions[l.environment]);
   if(!player&&l.notes)lines.push(l.notes);
   for(const x of rules)lines.push(x.category+': '+x.status+(x.detail?' — '+x.detail:'')+(!player&&x.notes?'\n'+x.notes:'')+(!player&&!x.public?' [GM-only]':''));
   for(const x of special)lines.push(x.name+' — '+x.description+(!player&&x.notes?'\n'+x.notes:'')+(!player&&!x.public?' [GM-only]':''));
  }
 }
 const facilities=(p.facilities??[]).filter(x=>!player||x.public);
 if(facilities.length||!player&&p.facilities){lines.push('LOCAL SERVICES');for(const x of facilities)lines.push(x.name+' — '+[x.category,x.location,x.quality,x.availability,x.specialties,x.requirements].filter(Boolean).join(' · ')+(!player&&x.owner?'\nOwner / faction: '+x.owner:'')+(!player&&x.notes?'\n'+x.notes:'')+(!player&&!x.public?' [GM-only]':''));}
 return lines.join('\n');
}
export function planetTradeAdvisory(p:Planet):string{
 const cats=['Personal weapons','Military weapons & explosives','Lightsabers','Armor','Controlled substances','Restricted trade','Customs','Salvage'];
 const restrictions=p.laws?.regulations.filter(x=>cats.includes(x.category)&&!['Unrestricted','No established law'].includes(x.status)).map(x=>x.category+': '+x.status)??[];
 const black=p.facilities?.filter(x=>x.category==='Black market'&&x.availability!=='Temporarily unavailable').map(x=>x.name)??[];
 return [p.laws?'Legal environment: '+p.laws.environment:'',restrictions.join('; '),black.length?'Underground contacts: '+black.join(', '):''].filter(Boolean).join(' · ');
}
const obj=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const str=(x:unknown,max=200):x is string=>typeof x==='string'&&x.length<=max;
const one=(x:unknown,values:readonly string[])=>typeof x==='string'&&values.includes(x);
const unique=(a:unknown[],key:string)=>new Set(a.map(x=>(x as Record<string,unknown>)[key])).size===a.length;
const visible=(x:Record<string,unknown>)=>typeof x.public==='boolean'&&str(x.notes,20000);
const named=(x:unknown):x is Record<string,unknown>=>obj(x)&&str(x.id)&&!!x.id&&str(x.name)&&visible(x);
export function validPlanetLaws(x:unknown):x is PlanetLaws{
 return obj(x)&&one(x.environment,legalEnvironments)&&visible(x)&&Array.isArray(x.regulations)&&x.regulations.length===lawCategories.length&&x.regulations.every(v=>obj(v)&&one(v.category,lawCategories)&&one(v.status,regulationStatuses)&&str(v.detail,20000)&&visible(v))&&unique(x.regulations,'category')&&Array.isArray(x.special)&&x.special.length<=100&&x.special.every(v=>named(v)&&str(v.description,20000))&&unique(x.special,'id');
}
export function validPlanetFacilities(x:unknown):x is PlanetFacility[]{
 return Array.isArray(x)&&x.length<=100&&x.every(v=>named(v)&&one(v.category,serviceCategories)&&one(v.quality,serviceQualities)&&one(v.availability,serviceAvailability)&&str(v.location)&&str(v.owner)&&str(v.specialties,20000)&&str(v.requirements,20000))&&unique(x,'id');
}
