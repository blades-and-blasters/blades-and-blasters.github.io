import { circumstances, locations, newId, tradeIds, defaults, generateMerchant, newMerchant, type Config, type PlanetMarket } from './merchantGenerator';
import { environmentalHazards } from './environmentalHazards';
import { regionalMarket, operationSectorContext, securityStatuses, type Sector, type SectorTracker } from './sectorTracker';
import { contextualFactionRecords, contextualFactionText, type FactionLibrary } from './factionTracker';
import { makeOperation, makeRecord, type Operation } from './operationPlanner';
import { withPlanetLawsServices, planetLawsServicesText, validPlanetLaws, validPlanetFacilities, type PlanetLaws, type PlanetFacility } from './planetLawsServices';

export const PLANET_STORAGE_KEY='bb.planets.v1';
export const populationLevels=['Scattered settlements','Sparse','Settled','Dense','Planetwide metropolis'] as const;
export const gravities=['Low','Standard','High'] as const;
export const atmospheres=['Breathable','Thin','Polluted','Toxic','Airless'] as const;
type Population=typeof populationLevels[number];
type Gravity=typeof gravities[number];
type Atmosphere=typeof atmospheres[number];
type Location=Config['location'];
type Circumstance=Config['circumstance'];
type LocalFeature={id:string;name:string;description:string;public:boolean;notes:string};
export type PlanetPOI=LocalFeature & {kind:string};
export type PlanetEvent=LocalFeature & {status:'Active'|'Resolved';imports:string[];exports:string[]};
export type Planet={
 id:string;name:string;sectorId:string;sectorName:string;regionKnown:boolean;statusKnown:boolean;archetype:Archetype;terrain:string;climate:string;atmosphere:Atmosphere;gravity:Gravity;population:Population;
 location:Location;economy:Circumstance;security:typeof securityStatuses[number];controller:string;controllerKnown:boolean;description:string;notes:string;
 hazards:string[];imports:string[];exports:string[];restrictedGoods:string[];pois:PlanetPOI[];events:PlanetEvent[];
 laws?:PlanetLaws;facilities?:PlanetFacility[];
};
export type PlanetLibrary={version:1;activeId:string;planets:Planet[]};
const words=(s:string)=>s.split(' ');
const roots=words('Aev Arven Ashkar Aul Avar Bex Bral Brev Cal Cer Cev Cind Cor Dair Dask Daven Der Dovar Drav Elar Embr Esh Evor Fal Far Fel Fer Fyn Galt Gar Gav Hel Hesk Ilvar Irid Jask Jor Juv Kael Kair Kel Kest Kor Kral Leth Lir Lorn Luv Mael Mar Mav Mer Morn Naev Neral Nesk Niv Nor Olar Osk Phael Pryn Qal Quor Ral Rask Rhel Riv Rovan Saev Sarn Sel Ser Shal Sol Tair Tal Taren Terv Thal Thrask Tor Tov Urven Val Varn Vask Vel Vey Vorn Weth Wyr Xael Xev Yal Yev Zar Zev Zor');
const endings=words('a aba ador ael aera ahn ak al alis am an andor ar ara aren aris aro ath av ax aya ean ek el ela elis em en endra er era es eth ia ial ion ir ira is ith ivo ix la lan las len lia lin lor ma mar me mer na nara neth nia nin nor oa od ol olyn on ona or ora orin os oth ov ra ren ria ris ron sa sar sel sia sor ta tan tar tel thon tra uen ul ula un ura va ven vor ys zan');
const titles=words('Ardent Argent Amber Auric Azure Black Bright Copper Crown Distant Dawn Dusk Fallow Flint Frost Gilded Glass Grey Hollow Iron Jade Ivory Lapis Last Lucent Mist Opal Pale Quiet Red Sable Silver Silent Slate Solace Star Stone Verdant Violet');
const nouns=words('Basin Belt Crossing Deep Drift Edge Expanse Field Gate Haven Heights Hollow March Meridian Reach Reef Rest Rise Run Sea Shelf Shoal Vale Verge Watch Wastes');
export const planetNames=[...new Set([...roots.flatMap(a=>endings.map(b=>a+b)),...titles.flatMap(a=>nouns.map(b=>a+' '+b))])];
const pick=<T>(a:readonly T[],r:()=>number):T=>a[Math.floor(r()*a.length)]!;
const unique=<T>(a:readonly T[])=>[...new Set(a)];
const trade=(...ids:string[])=>ids.map(id=>'trade-'+id).filter(id=>tradeIds.has(id));
const sample=<T>(a:readonly T[],n:number,r:()=>number)=>{const pool=[...a],out:T[]=[];while(out.length<n&&pool.length)out.push(pool.splice(Math.floor(r()*pool.length),1)[0]!);return out;};
export function planetName(existing:readonly string[]=[],r:()=>number=Math.random):string{
 const used=new Set(existing.map(n=>n.trim().toLowerCase()));return pick(planetNames.filter(n=>!used.has(n.toLowerCase())),r)??newId();
}
type PlaceTemplate=[kind:string,name:string,description:string,hidden?:boolean];
type EventTemplate={name:string;description:string;imports:string[];exports:string[];hidden?:boolean};
const event=(name:string,description:string,imports:string[]=[],exports:string[]=[],hidden=false):EventTemplate=>({name,description,imports,exports,hidden});
type WorldProfile={terrain:string[];climate:string[];atmosphere:Atmosphere;locations:Location[];populations:Population[];hazards:string[];imports:string[];exports:string[];pois:PlaceTemplate[];events:EventTemplate[]};
const profiles={
 'Temperate':{terrain:['Broad plains and river valleys','Mixed forests and foothills','Highland plateaus and fertile basins'],climate:['Mild seasons','Cool, wet winters','Warm and humid summers'],atmosphere:'Breathable',locations:['Rural settlement','Agricultural world','Major city','Trade hub'],populations:['Settled','Dense'],hazards:['heavy-rain','thunderstorm','dense-fog','flooding'],imports:trade('machine-components','fuel-cells'),exports:trade('agricultural-produce','processed-foodstuffs'),pois:[['Agriculture','The Greenwater Cooperative','A patchwork of farms supplying local settlements.'],['Settlement','Riverside Exchange','A regional market and meeting point along a major river.'],['Infrastructure','Old Aqueduct','Pumps and channels supplying nearby farms and towns.'],['Wilderness','Highland Reserve','Protected woodland crossed by old survey roads.']],events:[event('Harvest festival','Seasonal markets draw traders and travelers to the settlements.',[],trade('agricultural-produce','processed-foodstuffs')),event('Failed harvest','Crop losses have driven up the price of food and forced farmers to look elsewhere for supplies.',trade('agricultural-produce','processed-foodstuffs')),event('Water rights dispute','Neighboring settlements disagree over shared reservoirs.',trade('water-reserves'))]},
 'Desert':{terrain:['Dune seas and rocky mesas','Dry salt basins and canyons','Scattered oases and badlands'],climate:['Arid days and cold nights','Persistent dry heat','Seasonal dust storms'],atmosphere:'Breathable',locations:['Remote outpost','Mining colony','Rural settlement','Fuel refinery'],populations:['Scattered settlements','Sparse'],hazards:['severe-heat','sandstorm','loose-sand','extreme-winds'],imports:trade('water-reserves','processed-foodstuffs','medical-cargo'),exports:trade('raw-ore','rare-crystals'),pois:[['Settlement','Wellspring','A settlement built around a carefully guarded water source.'],['Extraction','Saltglass Excavation','Mining equipment operates in a deep exposed basin.'],['Wilderness','The Long Dunes','Open dunes broken by isolated rocky landmarks.'],['Ruins','Buried Relay','The remains of a communications installation emerge after storms.',true]],events:[event('Water shortage','Reservoir levels have fallen and merchants are competing for water deliveries.',trade('water-reserves')),event('Dune route closes','A storm has buried an overland route. Travel has shifted to longer paths.',trade('fuel-cells','machine-components')),event('New mineral seam','A recent survey has led to a small mineral rush.',trade('machine-components'),trade('raw-ore','rare-crystals'))]},
 'Frozen':{terrain:['Glaciers and exposed rock','Frozen seas and wind-scoured tundra','Snowbound mountains and ice valleys'],climate:['Persistent freezing temperatures','Long polar nights','Frequent snow and violent storms'],atmosphere:'Breathable',locations:['Remote outpost','Research colony','Mining colony','Military installation'],populations:['Scattered settlements','Sparse'],hazards:['severe-cold','snowstorm','blizzard','deep-snow'],imports:trade('fuel-cells','processed-foodstuffs','machine-components'),exports:trade('water-reserves','raw-ore'),pois:[['Research','Icecore Station','An enclosed field station catalogues ancient layers of ice.'],['Extraction','Glacier Works','A facility extracts and processes buried deposits.'],['Wilderness','The White Pass','A narrow passage through exposed, avalanche-prone mountains.'],['Infrastructure','Thermal Shelter','A heated waystation marks an otherwise dangerous overland route.']],events:[event('Heating failure','Settlements are seeking fuel and replacement machinery for damaged heating systems.',trade('fuel-cells','machine-components')),event('Ice road opens','A seasonally accessible route has reopened between remote settlements.'),event('Expedition overdue','A survey team has missed its scheduled check-in amid deteriorating weather.',[],[],true)]},
 'Forest':{terrain:['Dense canopy and steep ravines','Ancient woodland and river gorges','Towering rainforest and mossy uplands'],climate:['Humid with frequent storms','Warm year-round','Cool under a continuous canopy'],atmosphere:'Breathable',locations:['Rural settlement','Agricultural world','Research colony','Remote outpost'],populations:['Sparse','Settled'],hazards:['dense-vegetation','heavy-rain','toxic-spores','parasitic-insects'],imports:trade('machine-components','medical-cargo'),exports:trade('agricultural-produce','pharmaceutical-compounds'),pois:[['Settlement','Canopy Landing','A clearing supports a modest landing site and nearby settlement.'],['Research','Underleaf Conservatory','Biologists maintain a carefully screened field facility.'],['Wilderness','The Rootbridge','Natural bridges and thick vegetation make ground passage difficult.'],['Ruins','Forgotten Foundation','Stonework protrudes through the roots of old trees.',true]],events:[event('Spore season','The vegetation is releasing unusually dense spores; settlers are restricting travel.',trade('medical-cargo','pharmaceutical-compounds')),event('Medicinal harvest','Local collectors have brought a fresh batch of botanical materials to market.',[],trade('pharmaceutical-compounds')),event('Clearing dispute','Settlers and researchers disagree over expanding the local landing grounds.')]},
 'Wetlands':{terrain:['Deep swamps and reed-covered lakes','Flooded forest and muddy channels','Marsh islands and broad river deltas'],climate:['Warm and rain-soaked','Seasonally flooded','Humid with persistent fog'],atmosphere:'Breathable',locations:['Rural settlement','Research colony','Remote outpost','Agricultural world'],populations:['Sparse','Settled'],hazards:['mud-and-swampland','dense-fog','flooding','heavy-rain'],imports:trade('machine-components','medical-cargo','fuel-cells'),exports:trade('agricultural-produce','pharmaceutical-compounds'),pois:[['Settlement','Stiltwater','Homes and services stand above shifting floodwaters.'],['Infrastructure','Raised Causeway','A rare reliable ground route connects settlements.'],['Wilderness','The Silt Maze','Deep mud and vegetation obscure a network of channels.'],['Research','Marsh Survey Camp','A temporary facility studies local organisms and water quality.']],events:[event('Flood season','Routes have become unreliable and isolated communities need deliveries.',trade('processed-foodstuffs','medical-cargo')),event('Channel survey','Recent mapping has uncovered alternate routes through the wetlands.'),event('Contaminated water','A local water source has become unsafe.',trade('water-reserves','medical-cargo'))]},
 'Oceanic':{terrain:['Open oceans and scattered islands','Archipelagos and shallow reefs','Floating settlements and deep trenches'],climate:['Strong maritime winds','Seasonal tropical storms','Cool maritime rains'],atmosphere:'Breathable',locations:['Rural settlement','Research colony','Trade hub','Major city'],populations:['Sparse','Settled','Dense'],hazards:['extreme-winds','heavy-rain','flooding','thunderstorm'],imports:trade('refined-alloys','machine-components','fuel-cells'),exports:trade('processed-foodstuffs','water-reserves','pharmaceutical-compounds'),pois:[['Settlement','Harbor Ring','A cluster of docks and floating buildings handles incoming traffic.'],['Research','Pelagic Observatory','A station monitors currents and deep-water activity.'],['Infrastructure','Waveworks','A power and processing facility is anchored offshore.'],['Wilderness','The Outer Shoals','Reefs and small islands surround stretches of rough water.']],events:[event('Storm damage','Several platforms require replacement materials and machinery.',trade('construction-materials','machine-components')),event('Fishing season','A seasonal catch has increased processed food supply.',[],trade('processed-foodstuffs')),event('Deepwater discovery','A survey reports unusual readings near a particularly remote trench.',[],[],true)]},
 'Industrial':{terrain:['Factory districts and rail corridors','Refinery basins and sprawling industrial complexes','Dense manufacturing cities and waste flats'],climate:['Hazy skies and industrial heat','Polluted rainfall','Dry and smoke-filled'],atmosphere:'Polluted',locations:['Industrial center','Fuel refinery','Major city','Technology center'],populations:['Settled','Dense','Planetwide metropolis'],hazards:['heavy-air-pollution','industrial-smoke','acid-rain','rubble-and-debris'],imports:trade('raw-ore','fuel-cells','microelectronics'),exports:trade('refined-alloys','machine-components','industrial-chemicals'),pois:[['Industry','Foundry District','A manufacturing complex supplies parts and fabricated materials.'],['Infrastructure','Freight Spine','Warehouses and freight corridors handle enormous cargo volumes.'],['Settlement','Worker Quarter','Dense housing surrounds local shops and services.'],['Restricted','Condemned Plant','An old production line has been closed and fenced off.',true]],events:[event('Production surge','Factories are seeking additional feedstock and electronics.',trade('raw-ore','microelectronics'),trade('machine-components')),event('Labor stoppage','Disrupted shifts have delayed shipments and created local shortages.',trade('machine-components','refined-alloys')),event('Refinery incident','Local maintenance crews urgently seek replacement components.',trade('machine-components','industrial-chemicals'))]},
 'Urban':{terrain:['Dense urban districts and transit corridors','City-covered plains with layered construction','High towers linked by aerial routes'],climate:['Controlled interior climates','Urban heat and haze','Seasonal rain between towers'],atmosphere:'Breathable',locations:['Major city','Trade hub','Technology center','Criminal stronghold','Industrial center'],populations:['Dense','Planetwide metropolis'],hazards:['heavy-air-pollution','industrial-smoke','dense-fog','rubble-and-debris'],imports:trade('agricultural-produce','processed-foodstuffs','luxury-goods'),exports:trade('microelectronics','fine-textiles'),pois:[['Commerce','Mercantile District','A wide range of businesses serve local buyers and visiting crews.'],['Government','Civic Plaza','Administrative buildings surround open public spaces.'],['Infrastructure','Transit Junction','Passenger and freight lines pass through a heavily used junction.'],['Settlement','Lower Levels','Older neighborhoods sit beneath newer construction.'],['Restricted','Sealed Service Tunnels','Disused utility passages connect otherwise separated districts.',true]],events:[event('Trade exposition','Specialist suppliers are attracting visiting buyers.',trade('luxury-goods','scientific-instruments')),event('Transit disruption','A major route is temporarily closed, shifting crowds and deliveries.'),event('Underworld dispute','Competing contacts have started disrupting business in a few districts.',[],[],true)]},
 'Volcanic':{terrain:['Lava fields and ash-covered plateaus','Geothermal basins and fractured rock','Volcanic islands and steep ridges'],climate:['Intermittent ash storms','Geothermal heat and toxic plumes','Frequent seismic activity'],atmosphere:'Polluted',locations:['Mining colony','Industrial center','Research colony','Remote outpost'],populations:['Scattered settlements','Sparse'],hazards:['volcanic-ash','severe-heat','toxic-atmosphere','extreme-winds'],imports:trade('water-reserves','medical-cargo','machine-components'),exports:trade('raw-ore','rare-crystals','refined-alloys'),pois:[['Extraction','Basalt Works','An extraction camp operates from fortified shelters.'],['Research','Caldera Observatory','Sensors monitor underground activity and changing terrain.'],['Wilderness','The Black Flats','Ash obscures fractured rock between active areas.'],['Infrastructure','Geothermal Plant','An energy facility taps the heat beneath the surface.']],events:[event('Ash plume','Weather has disrupted landing and ground transport.',trade('machine-components','medical-cargo')),event('Extraction boom','A productive deposit is generating a fresh supply of ores.',[],trade('raw-ore','rare-crystals')),event('Seismic warning','Local monitoring stations report rising activity near established facilities.')]},
 'Barren':{terrain:['Airless craters and dusty rock','Scarred plateaus and exposed mineral deposits','Rugged desolate valleys'],climate:['Extreme day-night temperature variation','Radiation-exposed surface','Cold, dry and windless'],atmosphere:'Airless',locations:['Mining colony','Research colony','Remote outpost','Military installation'],populations:['Scattered settlements','Sparse'],hazards:['vacuum','radiation','solar-storms'],imports:trade('water-reserves','processed-foodstuffs','fuel-cells','machine-components'),exports:trade('raw-ore','precious-metals'),pois:[['Settlement','Pressure Dome','Enclosed habitation and basic services depend on functioning life support.'],['Extraction','Crater Mine','A network of sealed machinery extracts material from the surface.'],['Infrastructure','Beacon Array','A navigation and communications system serves the surrounding area.'],['Ruins','Abandoned Habitat','An older sealed installation lost its original occupants.',true]],events:[event('Life support supply shortage','Enclosed settlements urgently require food, water and replacement equipment.',trade('water-reserves','processed-foodstuffs','machine-components')),event('New extraction shaft','A fresh mineral shipment is ready for collection.',[],trade('raw-ore','precious-metals')),event('Relay malfunction','Intermittent communications are complicating navigation and deliveries.')]}
} satisfies Record<string,WorldProfile>;
export type Archetype=keyof typeof profiles;
export const archetypes=Object.keys(profiles) as Archetype[];
const tactical:Record<Archetype,string[]>={
 Temperate:['flash-floods','lightning-strike','steep-slopes-and-cliffs'],
 Desert:['quicksand','flash-floods','rockfalls'],
 Frozen:['ice','thin-ice','avalanches'],
 Forest:['thorned-vegetation','hallucinogenic-spores','explosive-flora'],
 Wetlands:['strong-water-currents','quicksand','toxic-vegetation'],
 Oceanic:['strong-water-currents','lightning-strike','flash-floods'],
 Industrial:['industrial-machinery','fuel-spills','exposed-power-conduits','toxic-gas-pockets'],
 Urban:['dense-crowds','structural-collapse','exposed-power-conduits'],
 Volcanic:['lava','geothermal-vents','earthquakes','toxic-gas-pockets'],
 Barren:['sudden-decompression','rockfalls','exposed-power-conduits']
};
const sharedPOIs:PlaceTemplate[]=[['Infrastructure','Landing Grounds','A designated landing area serves the surrounding settlements; available services are at the GM’s discretion.'],['Commerce','Local Exchange','Independent traders and brokers arrange sales and deliveries.'],['Infrastructure','Survey Relay','A communications installation provides limited local coverage.'],['Ruins','Old Survey Site','Records point to an abandoned expedition camp.',true],['Wilderness','Outer Survey Boundary','Mapped routes end beyond the established settlement.']];
const sharedEvents=[event('Delayed freighter','A regularly scheduled cargo shipment has not arrived.',trade('processed-foodstuffs','machine-components')),event('New survey contract','Local officials are seeking up-to-date exploration information.'),event('Local election','Public meetings and changing local priorities are drawing attention.'),event('Unregistered transmission','A signal has been detected outside the usual communication network.',[],[],true),event('Medical shortage','Local providers are requesting new medical cargo.',trade('medical-cargo','pharmaceutical-compounds')),event('Supply convoy arrives','A scheduled delivery has brought surplus routine cargo to local warehouses.',[],trade('processed-foodstuffs','fuel-cells'))];
export function hazardFor(id:string){
 const alias:Record<string,string>={'severe-heat':'extreme-heat','severe-cold':'extreme-cold'};
 return environmentalHazards.find(h=>h.id===id)??environmentalHazards.find(h=>h.id===alias[id])??environmentalHazards.find(h=>alias[h.id]===id);
}
export const newPOI=():PlanetPOI=>({id:newId(),name:'New location',kind:'Other',description:'',notes:'',public:false});
export const newPlanetEvent=():PlanetEvent=>({id:newId(),name:'New event',description:'',notes:'',public:false,status:'Active',imports:[],exports:[]});
/** Preserve an unconditional chance of drawing any compatible option. */
export const sectorOutlierChance=.25;
const weightedPick=<T>(options:readonly T[],weight:(value:T)=>number,r:()=>number):T=>{
 if(r()<sectorOutlierChance)return pick(options,r);
 const weights=options.map(weight),total=weights.reduce((a,b)=>a+b,0);
 let roll=r()*total;
 for(let i=0;i<options.length;i++){roll-=weights[i]!;if(roll<0)return options[i]!;}
 return options[options.length-1]!;
};
const developedSector=(sector:Sector)=>['core-worlds','colonies','inner-rim','corporate-sector'].includes(sector.id);
const frontierSector=(sector:Sector)=>sector.id.endsWith('outer-rim')||['wild-space','unknown-regions','deep-core'].includes(sector.id);
type IndustryAffinity={worlds:readonly Archetype[];locations:readonly Location[]};
const industry=(worlds:readonly Archetype[],locations:readonly Location[]):IndustryAffinity=>({worlds,locations});
// Additional plausible industries supplement the canonical archetype trade lists.
// Only long-term regional import/export records are used; temporary events affect
// the current merchant market, not a world's terrain or permanent population.
const industries:Record<string,IndustryAffinity>={
 'trade-agricultural-produce':industry(['Temperate','Forest','Wetlands'],['Agricultural world','Rural settlement']),
 'trade-processed-foodstuffs':industry(['Temperate','Oceanic','Forest','Wetlands'],['Agricultural world','Rural settlement','Industrial center']),
 'trade-water-reserves':industry(['Frozen','Oceanic','Wetlands'],['Rural settlement','Trade hub']),
 'trade-raw-ore':industry(['Desert','Frozen','Volcanic','Barren'],['Mining colony']),
 'trade-refined-alloys':industry(['Industrial','Volcanic'],['Industrial center','Mining colony']),
 'trade-industrial-chemicals':industry(['Industrial','Volcanic'],['Industrial center','Fuel refinery']),
 'trade-construction-materials':industry(['Industrial','Volcanic'],['Industrial center']),
 'trade-fuel-cells':industry(['Industrial','Desert','Volcanic'],['Fuel refinery','Industrial center']),
 'trade-machine-components':industry(['Industrial','Urban'],['Industrial center','Technology center']),
 'trade-droid-components':industry(['Industrial','Urban'],['Industrial center','Technology center']),
 'trade-microelectronics':industry(['Industrial','Urban'],['Technology center','Industrial center']),
 'trade-medical-cargo':industry(['Industrial','Urban'],['Technology center','Major city']),
 'trade-pharmaceutical-compounds':industry(['Forest','Wetlands','Oceanic','Industrial'],['Research colony','Technology center']),
 'trade-scientific-instruments':industry(['Industrial','Urban','Frozen'],['Research colony','Technology center']),
 'trade-fine-textiles':industry(['Urban','Temperate','Forest'],['Industrial center','Agricultural world']),
 'trade-luxury-spirits':industry(['Temperate','Urban'],['Agricultural world','Trade hub']),
 'trade-luxury-goods':industry(['Urban','Industrial'],['Trade hub','Major city']),
 'trade-precious-metals':industry(['Desert','Volcanic','Barren'],['Mining colony']),
 'trade-exotic-spices':industry(['Temperate','Desert','Forest','Wetlands'],['Agricultural world','Rural settlement']),
 'trade-rare-crystals':industry(['Desert','Volcanic','Barren'],['Mining colony','Research colony']),
 'trade-historical-artifacts':industry(['Barren','Desert','Forest'],['Research colony','Trade hub'])
};
const advancedLocations:readonly Location[]=['Major city','Trade hub','Technology center','Industrial center'];
const remoteLocations:readonly Location[]=['Remote outpost','Rural settlement'];
const luxuryExports=new Set(['trade-luxury-spirits','trade-luxury-goods','trade-historical-artifacts','trade-exotic-spices','trade-fine-textiles']);
/** Relative weights for randomly generated worlds, independent of the sector ID
 * for custom regions. Every type remains possible, even with a strong industry. */
export function sectorArchetypeWeights(sector:Sector):Record<Archetype,number>{
 return Object.fromEntries(archetypes.map(world=>{
  const profile:WorldProfile=profiles[world];
  let prior=1;
  if(developedSector(sector))prior+=world==='Urban'||world==='Industrial'?2:world==='Temperate'?1:0;
  if(frontierSector(sector)&&(['Desert','Frozen','Forest','Barren'] as Archetype[]).includes(world))prior+=1;
  if(sector.economy==='Prosperous'&&(world==='Urban'||world==='Industrial'))prior+=1;
  const output=sector.exports.reduce((sum,id)=>sum+(profile.exports.includes(id)?3:industries[id]?.worlds.includes(world)?1.75:0),0);
  const input=sector.imports.reduce((sum,id)=>sum+(profile.imports.includes(id) ? .6 : 0),0);
  return [world,prior+Math.min(10,output+input)];
 })) as Record<Archetype,number>;
}
export function chooseSectorArchetype(sector:Sector,r:()=>number=Math.random):Archetype{
 const weights=sectorArchetypeWeights(sector);
 return weightedPick(archetypes,world=>weights[world],r);
}
// Economics can change development within believable archetype limits, without
// treating prosperity as a different climate or eliminating remote communities.
function development(sector:Sector,economy:Circumstance):number{
 const regional=developedSector(sector)?1:frontierSector(sector)?-1:0;
 const advancedGoods=new Set(['trade-droid-components','trade-microelectronics','trade-scientific-instruments','trade-machine-components','trade-medical-cargo','trade-construction-materials','trade-refined-alloys']);
 const advanced=sector.exports.filter(id=>advancedGoods.has(id)).length;
 const industryDevelopment=advanced>=2&&advanced>=sector.exports.length/2 ? .75 : 0;
 const local=economy==='Prosperous'?2:economy==='Impoverished'?-2:economy==='Recovering from disaster'?-1:0;
 return Math.max(-3,Math.min(3,regional+industryDevelopment+local));
}
export function chooseSectorPopulation(world:Archetype,sector:Sector,economy:Circumstance,r:()=>number=Math.random):Population{
 const candidates:readonly Population[]=profiles[world].populations;
 const d=development(sector,economy);
 return weightedPick(candidates,p=>{
  const position=candidates.length===1?0:2*candidates.indexOf(p)/(candidates.length-1)-1;
  return Math.max(.5,2+d*position);
 },r);
}
export function chooseSectorLocation(world:Archetype,sector:Sector,economy:Circumstance,r:()=>number=Math.random):Location{
 const d=development(sector,economy);
 return weightedPick<Location>(profiles[world].locations,location=>{
  const industryWeight=sector.exports.reduce((sum,id)=>sum+(industries[id]?.worlds.includes(world)&&industries[id]?.locations.includes(location)?2:0),0);
  const city=advancedLocations.includes(location)?1:remoteLocations.includes(location)?-1:0;
  return Math.max(.5,2+d*city)+Math.min(8,industryWeight);
 },r);
}
function addRegionalTrade(p:WorldProfile,world:Archetype,location:Location,economy:Circumstance,sector:Sector|undefined,r:()=>number){
 const imports=[...p.imports],exports=[...p.exports].filter(id=>!imports.includes(id));
 if(!sector)return {imports,exports};
 // At most one additional compatible export and import: regional abundance
 // does not mean every planet produces every good, especially contraband.
 const extraExports=sector.exports.filter(id=>tradeIds.has(id)&&!imports.includes(id)&&!exports.includes(id)&&industries[id]?.worlds.includes(world)&&industries[id]?.locations.includes(location)&&!(economy==='Impoverished'&&luxuryExports.has(id)));
 if(extraExports.length&&r()<.50)exports.push(pick(extraExports,r));
 const compatibleInputs:Partial<Record<Location,readonly string[]>>={
  'Agricultural world':trade('machine-components','industrial-chemicals','water-reserves'),
  'Rural settlement':trade('medical-cargo','processed-foodstuffs','water-reserves'),
  'Mining colony':trade('machine-components','industrial-chemicals','construction-materials','fuel-cells'),
  'Industrial center':trade('raw-ore','refined-alloys','machine-components','microelectronics','industrial-chemicals','construction-materials','fuel-cells'),
  'Fuel refinery':trade('machine-components','raw-ore','industrial-chemicals'),
  'Technology center':trade('microelectronics','scientific-instruments','machine-components','droid-components'),
  'Research colony':trade('scientific-instruments','medical-cargo','microelectronics'),
  'Trade hub':trade('fuel-cells','construction-materials','processed-foodstuffs'),
  'Major city':trade('water-reserves','processed-foodstuffs','medical-cargo','construction-materials'),
  'Remote outpost':trade('fuel-cells','water-reserves','medical-cargo','processed-foodstuffs'),
  'Military installation':trade('fuel-cells','medical-cargo','refined-alloys','machine-components'),
  'Criminal stronghold':trade('processed-foodstuffs','fuel-cells','medical-cargo')
 };
 const extraImports=sector.imports.filter(id=>!imports.includes(id)&&!exports.includes(id)&&compatibleInputs[location]?.includes(id));
 if(extraImports.length&&r()<.50)imports.push(pick(extraImports,r));
 return {imports,exports};
}
export function generatePlanet({sector,archetype,existingNames=[]}:{sector?:Sector;archetype?:Archetype;existingNames?:readonly string[]}={},r:()=>number=Math.random):Planet{
 const world=archetype??(sector?chooseSectorArchetype(sector,r):pick(archetypes,r));
 const p:WorldProfile=profiles[world],name=planetName(existingNames,r);
 const economy=sector&&r()<.75?sector.economy:pick(['Stable','Stable','Stable','Prosperous','Impoverished','Recovering from disaster'] as const,r);
 const location=sector?chooseSectorLocation(world,sector,economy,r):pick(p.locations,r),terrain=pick(p.terrain,r),climate=pick(p.climate,r);
 const population=sector?chooseSectorPopulation(world,sector,economy,r):pick(p.populations,r);
 const gravity=pick(['Standard','Standard','Standard','Standard','Low','High'] as const,r);
 // Explicit sector security retains its original 75% inheritance chance.
 // Otherwise local conditions and sector politics inform the fallback.
 const fallbackSecurity:readonly Planet['security'][]=economy==='At war'?['Active combat']:sector?.political==='At war'?['Active combat','Active combat','Dangerous','Patrolled','Lawless']:sector?.political==='Occupied'||sector?.political==='Contested'?['Patrolled','Patrolled','Dangerous','Active combat','Secure']:sector?.political==='Fragmented'?['Lawless','Lawless','Dangerous','Patrolled','Secure']:['Secure','Patrolled','Patrolled','Dangerous','Lawless'];
 const security=sector&&sector.security!=='Unspecified'&&r()<.75?sector.security:pick(fallbackSecurity,r);
 const {imports,exports}=addRegionalTrade(p,world,location,economy,sector,r);
 const hazards=unique([p.hazards[0]!,...sample(p.hazards.slice(1),1+(r()<.45?1:0),r),...(gravity==='Low'?['low-gravity']:gravity==='High'?['high-gravity']:[]),...sample(tactical[world],1+(r()<.3?1:0),r)]);
 const pois=[...sample(p.pois,3,r),...sample(sharedPOIs,1+(r()<.35?1:0),r)].map(([kind,place,description,hidden])=>({...newPOI(),kind,name:r()<.55?place:pick(roots,r)+ ' '+place,description,public:!hidden}));
 // Local hardship has a concrete event; these do not automatically impose mechanical changes.
 const circumstanceEvent:Partial<Record<Circumstance,EventTemplate>>={
  'At war':event('Wartime requisitions','Local authorities and relief organizations are seeking essential materials as the conflict disrupts commerce.',trade('medical-cargo','fuel-cells','refined-alloys')),
  'Blockaded':event('Restricted shipping','Cargo routes are under pressure; basic imports are particularly sought after.',trade('processed-foodstuffs','fuel-cells','medical-cargo')),
  'Recovering from disaster':event('Reconstruction effort','Communities are seeking materials for repairs and emergency services.',trade('construction-materials','machine-components','medical-cargo')),
  'Impoverished':event('Essential imports needed','Local suppliers are prioritizing essential goods and maintenance over discretionary purchases.',trade('processed-foodstuffs','medical-cargo')),
  'Prosperous':event('Commercial expansion','Local firms are seeking new freight and specialist suppliers.',trade('microelectronics','machine-components'))
 };
 const current=circumstanceEvent[economy];
 const events=[...sample(p.events,1+(r()<.55?1:0),r),...(current?[{...current,hidden:!!sector&&(!sector.public||!sector.statusKnown)}]:sample(sharedEvents,r()<.75?1:0,r))].map(e=>({...newPlanetEvent(),name:e.name,description:e.description,public:!e.hidden,imports:[...e.imports],exports:[...e.exports]}));
 return withPlanetLawsServices({id:newId(),name,sectorId:sector?.id??'',sectorName:sector?.name??'',regionKnown:sector?.public??true,statusKnown:sector?sector.public&&sector.statusKnown:true,archetype:world,terrain,climate,atmosphere:p.atmosphere,gravity,population,location,economy,security,controller:sector?.controller??'',controllerKnown:sector?.public&&sector.controllerKnown||!sector,description:`${terrain}. ${climate}. Most commerce is concentrated around ${location==='Remote outpost'?'small outposts':location==='Major city'?'major cities':location.toLowerCase()+' facilities'}.`,notes:'',hazards,imports,exports,restrictedGoods:[],pois,events},sector,r);
}
export function planetMarket(planet:Planet):PlanetMarket{
 const imports=new Set(planet.imports),exports=new Set(planet.exports);
 for(const ev of planet.events.filter(e=>e.status==='Active')){
  for(const id of ev.imports){exports.delete(id);imports.add(id);}
  for(const id of ev.exports){imports.delete(id);exports.add(id);}
 }
 return {planetId:planet.id,planetName:planet.name,sectorId:planet.sectorId,imports:[...imports],exports:[...exports],restrictedGoods:[...planet.restrictedGoods]};
}
export function applyPlanet(config:Config,planet:Planet,sector?:Sector):Config{
 const {regionalMarket:_,...rest}=config;
 return {...rest,location:planet.location,circumstance:planet.economy,planetMarket:planetMarket(planet),...(sector&&sector.id===planet.sectorId?{regionalMarket:regionalMarket(sector)}:{})};
}
/** A planet link makes a fresh merchant, never inherits an unrelated merchant's settings or inventory. */
export function merchantOnPlanet(planet:Planet,sector?:Sector,r:()=>number=Math.random){
 return generateMerchant({...newMerchant(applyPlanet(defaults,planet,sector)),name:(planet.name+' merchant').slice(0,200)},r);
}
export function detachPlanet(config:Config):Config{const {planetMarket:_,...rest}=config;return rest;}
const goods=(ids:string[])=>ids.map(id=>id.replace(/^trade-/,'').replaceAll('-',' ')).join(', ')||'None specified';
export function planetText(p:Planet,player=false,sector?:Sector,factions?:FactionLibrary):string{
 const region=sector?.name??p.sectorName;
 return [p.name,...(region&&(!player||(p.regionKnown&&(!sector||sector.public)))?['Region: '+region]:[]),`${p.archetype} · ${p.population} · ${p.atmosphere} atmosphere · ${p.gravity} gravity`,p.terrain,p.climate,p.description,...(!player||p.statusKnown?[`Economy: ${p.economy} · Security: ${p.security}`]:[]),...(!player||p.controllerKnown&&(!sector||sector.controllerKnown&&sector.public)?[p.controller?'Control: '+p.controller:'']:[]),'Environmental considerations: '+p.hazards.map(id=>hazardFor(id)?.name??id).join(', '),...(!player?['Market: '+p.location,'Imports: '+goods(planetMarket(p).imports),'Exports: '+goods(planetMarket(p).exports),'Restricted: '+goods(p.restrictedGoods),p.notes]:[]),...(factions?[contextualFactionText(factions,{planetId:p.id,sectorId:p.sectorId,sectorKnown:p.regionKnown&&!!sector?.public},player)]:[]),planetLawsServicesText(p,player),'POINTS OF INTEREST',...p.pois.filter(x=>!player||x.public).map(x=>x.name+' — '+x.description+(!player&&x.notes?'\n'+x.notes:'')),'LOCAL EVENTS',...p.events.filter(x=>!player||x.public).map(x=>x.name+' ('+x.status+') — '+x.description+(!player&&x.notes?'\n'+x.notes:''))].filter(Boolean).join('\n\n');
}
export function operationOnPlanet(p:Planet,tracker?:SectorTracker,factions?:FactionLibrary):Operation{
 const sector=tracker?.sectors.find(s=>s.id===p.sectorId),region=sector?.name??p.sectorName;
 const op=makeOperation();
 return {...op,name:'Operation on '+p.name,setting:p.name+(region?' · '+region:''),circumstances:[p.archetype,p.economy,p.security,p.terrain,p.climate,p.atmosphere+' atmosphere',p.gravity+' gravity'].join(' · '),logistics:'Environmental considerations: '+p.hazards.map(id=>hazardFor(id)?.name??id).join(', '),notes:'Planet snapshot (GM-only; review for this operation)\n'+planetText(p,false,sector)+(sector&&tracker?'\n\n'+operationSectorContext(tracker,sector).notes:''),records:{...op.records,factions:factions?contextualFactionRecords(factions,{planetId:p.id,sectorId:p.sectorId,sectorKnown:p.regionKnown&&!!sector?.public}):[],locations:[...p.pois.map(x=>({...makeRecord('locations'),name:x.name,description:x.description,notes:x.notes,playerText:x.public?x.name+' — '+x.description:''})),...(p.laws?[{...makeRecord('locations'),name:'Local laws — '+p.name,description:planetLawsServicesText({...p,facilities:undefined},false),playerText:planetLawsServicesText({...p,facilities:undefined},true)}]:[]),...(p.facilities??[]).map(x=>({...makeRecord('locations'),name:x.name,description:planetLawsServicesText({...p,laws:undefined,facilities:[x]},false),playerText:planetLawsServicesText({...p,laws:undefined,facilities:[x]},true)}))],events:p.events.filter(x=>x.status==='Active').map(x=>({...makeRecord('events'),name:x.name,description:x.description,notes:x.notes,playerText:x.public?x.name+' — '+x.description:'',data:{status:'Occurred'}}))}};
}
const obj=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const str=(x:unknown,max=200):x is string=>typeof x==='string'&&x.length<=max;
const one=(x:unknown,values:readonly string[])=>typeof x==='string'&&values.includes(x);
const list=(x:unknown,values:Set<string>):x is string[]=>Array.isArray(x)&&x.length<=values.size&&x.every(v=>typeof v==='string'&&values.has(v))&&new Set(x).size===x.length;
const uniqueIds=(a:{id:string}[])=>new Set(a.map(x=>x.id)).size===a.length;
const feature=(x:unknown):x is LocalFeature=>obj(x)&&str(x.id)&&!!x.id&&str(x.name)&&str(x.description,20000)&&str(x.notes,20000)&&typeof x.public==='boolean';
const market=(x:Record<string,unknown>)=>list(x.imports,tradeIds)&&list(x.exports,tradeIds)&&!x.imports.some(id=>(x.exports as string[]).includes(id));
const poi=(x:unknown):x is PlanetPOI=>feature(x)&&str((x as PlanetPOI).kind);
const validEvent=(x:unknown):x is PlanetEvent=>feature(x)&&one((x as PlanetEvent).status,['Active','Resolved'])&&market(x as unknown as Record<string,unknown>);
function validPlanet(x:unknown):x is Planet{
 return obj(x)&&str(x.id)&&!!x.id&&str(x.name)&&str(x.sectorId)&&str(x.sectorName)&&typeof x.regionKnown==='boolean'&&typeof x.statusKnown==='boolean'&&one(x.archetype,archetypes)&&str(x.terrain,2000)&&str(x.climate,2000)&&one(x.atmosphere,atmospheres)&&one(x.gravity,gravities)&&one(x.population,populationLevels)&&one(x.location,locations)&&one(x.economy,circumstances)&&one(x.security,securityStatuses)&&str(x.controller)&&typeof x.controllerKnown==='boolean'&&str(x.description,20000)&&str(x.notes,20000)&&Array.isArray(x.hazards)&&x.hazards.length<=100&&x.hazards.every(h=>str(h,100)&&h.length>0)&&new Set(x.hazards).size===x.hazards.length&&market(x)&&list(x.restrictedGoods,tradeIds)&&Array.isArray(x.pois)&&x.pois.length<=100&&x.pois.every(poi)&&uniqueIds(x.pois)&&Array.isArray(x.events)&&x.events.length<=100&&x.events.every(validEvent)&&uniqueIds(x.events)&&(x.laws===undefined||validPlanetLaws(x.laws))&&(x.facilities===undefined||validPlanetFacilities(x.facilities));
}
export const emptyPlanets=():PlanetLibrary=>({version:1,activeId:'',planets:[]});
export function parsePlanets(x:unknown):PlanetLibrary{
 if(!obj(x)||x.version!==1||!Array.isArray(x.planets)||x.planets.length>200||!x.planets.every(validPlanet)||!uniqueIds(x.planets)||!str(x.activeId)||x.activeId!==''&&!x.planets.some(p=>p.id===x.activeId))throw Error('Invalid or unsupported planet backup. Existing records have not been changed.');
 return {version:1,activeId:x.activeId||x.planets[0]?.id||'',planets:x.planets};
}
export function loadPlanets(storage:Pick<Storage,'getItem'>):{library:PlanetLibrary;warning:string}{
 try{const raw=storage.getItem(PLANET_STORAGE_KEY);return {library:raw?parsePlanets(JSON.parse(raw)):emptyPlanets(),warning:''};}catch{return {library:emptyPlanets(),warning:'Saved planets could not be read. Automatic saving is paused to protect existing data.'};}
}
export function savePlanets(storage:Pick<Storage,'setItem'>,library:PlanetLibrary):boolean{
 try{storage.setItem(PLANET_STORAGE_KEY,JSON.stringify(library));return true;}catch{return false;}
}
