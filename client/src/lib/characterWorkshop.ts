import { classes, skills, weapons, armors, gadgets, forceAbilities, talentTrees, fightingStyles, lightsaberStances, items, weaponModifications, armorModifications } from './gameData';
import { calculateConfiguration, newConfiguration } from './equipmentConfiguration';

export const abilities = ['Strength','Dexterity','Constitution','Intelligence','Wisdom','Charisma'] as const;
export type Ability = typeof abilities[number];
export type Scores = Record<Ability, number>;
export const modifier = (score: number) => Math.floor((score - 10) / 2);
export const proficiency = (level: number) => 2 + Math.floor((level - 1) / 4);
export const signed = (n: number) => `${n >= 0 ? '+' : ''}${n}`;
export const blankScores = (n = 10): Scores => Object.fromEntries(abilities.map(a => [a,n])) as Scores;
export const asiLevels = [4,8,12,16] as const;
export interface Gear { id: string; mods: string[] }
export interface DroidPlan { chassis: string; weapon: string; plating: number; gadgets: Record<string,number>; skills: string[]; increases: Scores }
export interface Build {
  id: string; name: string; classId: string; subclassId: string; level: number;
  base: Scores; asi: Record<string,Scores>; hpAdjustment: number; baseSpeed: number;
  skills: string[]; expertise: string[]; style: string; talents: string[]; force: string[];
  gadgets: Record<string,number>; inventory: Record<string,number>; choices: Record<string,string[]>;
  overloads: string[]; droids: DroidPlan[]; armor: Gear; weapons: Gear[]; items: string[]; notes: string;
}
export const freshId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const freshDroid = (): DroidPlan => ({chassis:'medium-chassis',weapon:'',plating:0,gadgets:{},skills:[],increases:blankScores(0)});
export function newBuild(): Build {
  return {id:freshId(),name:'Untitled build',classId:'jedi-knight',subclassId:'',level:1,base:blankScores(),asi:{},hpAdjustment:0,baseSpeed:30,skills:[],expertise:[],style:'',talents:[],force:[],gadgets:{},inventory:{},choices:{},overloads:[],droids:[freshDroid(),freshDroid()],armor:{id:'',mods:[]},weapons:[{id:'',mods:[]},{id:'',mods:[]}],items:[],notes:''};
}
export const classSkillOptions = (c: typeof classes[number]) => c.skills.from.includes('Any') ? skills.map(s=>s.name) : c.skills.from;
export const getClass = (b: Build) => classes.find(c=>c.id===b.classId) ?? classes[0];
export const getSubclass = (b: Build) => b.level >= 3 ? getClass(b).subclasses.find(s=>s.id===b.subclassId) : undefined;
export const rollScore = (rng = Math.random) => Array.from({length:4},()=>1+Math.floor(rng()*6)).sort((a,b)=>b-a).slice(0,3).reduce((a,b)=>a+b,0);
// Match the selected subclass even for a below-level-3 preview, but only apply active subclass talents.
export const workshopTalentTree = (b: Build) => getClass(b).subclasses.some(s=>s.id===b.subclassId) ? talentTrees.find(t=>t.id===b.subclassId) : undefined;
export const selectedTalents = (b: Build) => {
  const t=getSubclass(b)?workshopTalentTree(b):undefined;
  return t?t.tiers.flatMap(tier=>tier.options.filter(o=>b.talents.includes(o.id)).map(o=>({...o, tree:t.name,tier:tier.tier}))):[];
};
export const sumSlots = (p: Record<string,number>) => Object.values(p).reduce((a,b)=>a+b,0);
export function gadgetCatalog(b: Build) { const sub=getSubclass(b); return [...gadgets,...(sub?.sniperGadgets??[]),...(sub?.operativeGadgets??[])]; }
export function subclassChoices(b: Build) {
  const s=getSubclass(b), l=b.level;
  const count = (levels:number[]) => levels.filter(x=>l>=x).length*2;
  if (!s) return undefined;
  if(s.commandoShots) return {label:'Specialized Shots',options:s.commandoShots,limit:count([3,7,10,15])};
  if(s.vanguardAbilities) return {label:'Vanguard Abilities',options:s.vanguardAbilities,limit:count([3,7,9,13])};
  if(s.scoundrelPresents) return {label:'Presents (available repertoire / favorites)',options:s.scoundrelPresents,limit:undefined};
  if(s.mercenaryAbilities) return {label:'Arsenal Abilities',options:s.mercenaryAbilities,limit:count([3,7,10,13])};
  if(s.marauderAbilities) return {label:'Channel Hatred Abilities',options:s.marauderAbilities,limit:count([3,7,10,15])};
  if(s.juggernautAbilities) return {label:'Channel Hatred Abilities',options:s.juggernautAbilities,limit:count([3,7,10,15])};
  if(s.mutagenicAbilities) return {label:'Horror Mutagenic Abilities',options:s.mutagenicAbilities,limit:2+(l>=7?2:0)+(l>=10?3:0)+(l>=13?4:0)};
  return undefined;
}
export function gearInfo(gear: Gear, kind:'armor'|'weapon') {
  const base=(kind==='armor'?armors:weapons).find(x=>x.id===gear.id);
  if(!base) return undefined;
  const validMods=gear.mods.filter(id=>(kind==='armor'?armorModifications:weaponModifications).some(m=>m.id===id));
  return calculateConfiguration({...newConfiguration(kind,base.id),additions:validMods.map(id=>({id}))});
}
export function calculateBuild(b: Build) {
  const c=getClass(b), sub=getSubclass(b), l=b.level, pb=proficiency(l), warnings:string[]=[];
  const scores={...b.base}; const unlocked=c.features.filter(f=>f.type==='asi' && f.level<=l).map(f=>f.level);
  for(const level of unlocked){const inc=b.asi[level]??blankScores(0);for(const a of abilities) { const add=Math.max(0,Math.min(2,inc[a])); if(add>0&&scores[a]+add>20)warnings.push(`Level ${level} ASI: ${a} cannot exceed 20.`); scores[a]+=Math.min(add,Math.max(0,20-scores[a])); } const n=Object.values(inc).reduce((a,b)=>a+b,0);if(n!==2) warnings.push(`Level ${level} ASI: ${n}/2 points assigned.`);}
  const mods=Object.fromEntries(abilities.map(a=>[a,modifier(scores[a])])) as Scores;
  const die=Number(c.hitDie.match(/d(\d+)/)?.[1]??8);
  const hp=die+(l-1)*(die/2+1)+l*mods.Constitution+b.hpAdjustment;
  if(hp<1) warnings.push('Maximum HP is below 1; check scores and HP adjustment.');
  if(l>=3&&!sub) warnings.push('Choose a subclass.');
  if(b.subclassId&&l<3) warnings.push('Subclass selection retained but inactive before level 3.');
  if(b.skills.length!==c.skills.choose) warnings.push(`Class skills: ${b.skills.length}/${c.skills.choose} selected.`);
  if(b.skills.some(s=>!classSkillOptions(c).includes(s))) warnings.push('Some skills are outside the class list (experimental).');
  const autoExpert=sub?.id==='shadow'?['Perception','Investigation']:[];
  const expertLimit=c.id==='agent'?(l>=11?2:1):0;
  if(b.expertise.length!==expertLimit) warnings.push(`Tradecraft Expertise: ${b.expertise.length}/${expertLimit} selected.`);
  if(b.expertise.some(s=>!b.skills.includes(s))) warnings.push('Tradecraft Expertise requires skill proficiency.');
  const autoProficient=c.id==='bounty-hunter'&&l>=11?classSkillOptions(c):[];
  const skillBonuses=skills.map(s=>({...s,proficient:b.skills.includes(s.name)||autoProficient.includes(s.name)||autoExpert.includes(s.name),bonus:mods[s.ability as Ability]+(autoExpert.includes(s.name)||(c.id==='agent'&&b.expertise.includes(s.name)&&b.skills.includes(s.name))?2*pb:(b.skills.includes(s.name)||autoProficient.includes(s.name))?pb:0),expert:autoExpert.includes(s.name)||(c.id==='agent'&&b.expertise.includes(s.name)&&b.skills.includes(s.name))}));
  const skillOptions=skillBonuses.map(s=>({...s,wisdomBonus:c.id==='jedi-consular'&&s.ability==='Charisma'?s.bonus-mods.Charisma+mods.Wisdom:undefined}));
  const saves=abilities.map(a=>({name:a,bonus:mods[a]+(c.savingThrows.includes(a)?pb:0)}));
  const armor=armors.find(a=>a.id===b.armor.id), armorConfig=gearInfo(b.armor,'armor');
  let ac=armor?Number(armor.ac.match(/^\d+/)?.[0])+(!armor.ac.includes('Dex')?0:armor.weight==='Medium'?Math.min(2,mods.Dexterity):mods.Dexterity):10+mods.Dexterity+(c.id==='smuggler'?mods.Charisma:0);
  if(armor&&!c.armorProficiencies.includes('All')&&!c.armorProficiencies.includes(armor.weight)) warnings.push(`${armor.name}: armor proficiency not met.`);
  if(armor?.minimumStrength!==undefined&&scores.Strength<armor.minimumStrength) warnings.push(`${armor.name}: requires Strength ${armor.minimumStrength}.`);
  if(armorConfig) warnings.push(...armorConfig.errors.map(e=>`${armor?.name}: ${e}`));
  const style=c.features.some(f=>f.name==='Fighting Style')?fightingStyles.find(s=>s.id===b.style&&s.availableTo.includes(c.name)):undefined;
  if(style?.id==='defense') warnings.push('Defense: +1 AC only against attacks from creatures from which you benefit from physical Cover; excluded from baseline AC.');
  const stance=c.features.some(f=>f.name==='Lightsaber Stance')?lightsaberStances.find(s=>s.name===b.style):undefined;
  if(c.features.some(f=>['Fighting Style','Lightsaber Stance'].includes(f.name))&&!style&&!stance) warnings.push('Choose a fighting style or lightsaber stance.');
  // Soresu is conditional on wielding a saber; do not include in unconditional AC.
  const weaponRows=b.weapons.flatMap(g=>{const w=weapons.find(x=>x.id===g.id);if(!w)return [];const cfg=gearInfo(g,'weapon')!;const has=(p:string)=>w.properties.some(x=>x===p||x.startsWith(p+' ('));
    const ability=has('High Recoil')?'Strength':w.category==='blaster'||has('Finesse')?'Dexterity':'Strength';
    const trained=c.weaponProficiencies.includes('All')||(w.category==='lightsaber'?c.weaponProficiencies.includes('Lightsabers'):c.weaponProficiencies.includes('Non-Lightsabers'));
    const proficient=trained&&(!has('Heavy')||scores.Strength>=13);
    if(!proficient) warnings.push(`${w.name}: weapon proficiency or Heavy Strength requirement not met.`);
    warnings.push(...cfg.errors.map(e=>`${w.name}: ${e}`));
    const attack=mods[ability]+(proficient?pb:0)+(has('Melting')?1:0);
    return [{name:w.name,ability,attack,dc:8+mods[ability]+(proficient?pb:0),spread:has('Spread Shot'),damage:w.damage,damageModifier:mods[ability],range:cfg.stats.find(([k])=>k==='Range')?.[1],config:cfg,proficient}];});
  const forceClass=['jedi-knight','jedi-consular','sith-warrior','sith-inquisitor'].includes(c.id);
  const talents=selectedTalents(b);
  const grantedForce=talents.some(t=>t.id==='sentinel-t4-a')?['force-leap']:[];
  const allowedForce=forceAbilities.filter(a=>forceClass&&(a.alignment==='universal'||a.alignment===(c.id.startsWith('jedi')?'light':'dark')));
  const activeForce=allowedForce.filter(a=>b.force.includes(a.id)&&!grantedForce.includes(a.id));
  const known=forceClass?l+(c.id==='jedi-consular'?2:0):0;
  const forcePoints=forceClass?l*(['jedi-consular','sith-inquisitor'].includes(c.id)?2:1):0;
  const forceAttack=forceClass?pb+mods[c.spellcastingAbility as Ability]:undefined;
  if(!forceClass&&b.force.length)warnings.push('Force selections retained but inactive on this class.');
  if(forceClass&&activeForce.length!==known) warnings.push(`Force abilities: ${activeForce.length}/${known} selected.`);
  if(forceClass&&b.force.some(id=>!allowedForce.some(a=>a.id===id))) warnings.push("Ineligible Force selections are retained but inactive; Jedi use Light and Universal, Sith use Dark and Universal.");
  let gadgetSlots=c.id==='agent'||c.id==='bounty-hunter'?l:c.id==='trooper'&&l>=7?3:0;
  if(sub?.id==='operative')gadgetSlots*=2;
  let inventorySlots=gadgetSlots*(sub?.id==='powertech'?2:1);
  // Explicit always-on talent effects; other talent rules remain visible as text.
  const inventoryTalent=talents.some(t=>t.id==='operative-t1-b');
  if(inventoryTalent&&gadgetSlots>0)inventorySlots+=pb;
  const gc=gadgetCatalog(b), allowed=new Set(gc.map(g=>g.id));
  const equipped=sumSlots(b.gadgets), inventory=sumSlots(b.inventory);
  if(equipped>gadgetSlots)warnings.push(`Equipped Gadget Slots: ${equipped}/${gadgetSlots}.`);
  if(inventory>inventorySlots)warnings.push(`Gadget Inventory: ${inventory}/${inventorySlots}.`);
  if(Object.keys({...b.gadgets,...b.inventory}).some(id=>!allowed.has(id)))warnings.push('Some selected gadgets are not available to the current subclass.');
  for(const [id,n] of Object.entries(b.gadgets)){const g=gc.find(g=>g.id===id);if(g&&n<g.slots)warnings.push(`${g.name}: requires at least ${g.slots} slots.`);if((b.inventory[id]??0)<n)warnings.push(`${g?.name??id}: equipped allocation exceeds stored inventory.`);}
  if(talents.length<unlocked.length)warnings.push(`Talent Points: ${unlocked.length-talents.length} unspent.`);
  if(talents.length>unlocked.length)warnings.push(`Talent Points: ${talents.length}/${unlocked.length} spent.`);
  const activeTree=sub?workshopTalentTree(b):undefined;
  if(activeTree)for(const tier of activeTree.tiers)if(tier.options.filter(o=>talents.some(t=>t.id===o.id)).length>1)warnings.push(`${activeTree.name} tier ${tier.tier}: choose one option.`);
  const choice=subclassChoices(b), choices=sub?b.choices[sub.id]??[]:[];
  if(choice?.limit!==undefined&&choices.length+(sub?.id==='alchemist'?b.overloads.length:0)!==choice.limit)warnings.push(`${choice.label}: ${choices.length+(sub?.id==='alchemist'?b.overloads.length:0)}/${choice.limit} selections.`);
  if(sub?.id==='alchemist'&&b.overloads.some(id=>!choices.includes(id)))warnings.push('Mutagenic Overload requires its underlying ability.');
  const resources=c.resources.filter(r=>!(c.id==='jedi-knight'&&l<2&&r.name==='Focus')).map(r=>({name:r.name,value: r.name==='Channel Hatred'?Math.floor((l-1)/2):r.name==='Force Points'?forcePoints:r.name==='Force Abilities Known'?known:r.name==='Gadget Slots'?gadgetSlots:r.name==='Gadget Inventory'?inventorySlots:r.name==='Energy Cells'?l*2:r.name==='Rage'?scores.Constitution*8:r.name==='Energy'&&sub?.id==='scoundrel'&&l>=10?150:r.maxValue??'See rule',description:r.description}));
  if(c.id==='trooper'&&l>=7) resources.push({name:'Gadget Slots',value:gadgetSlots,description:'Tricks of the Trade.'},{name:'Gadget Inventory',value:inventorySlots,description:'Tricks of the Trade.'});
  if(sub?.classResource){const r=sub.classResource;resources.push({name:r.name,value:sub.id==='mercenary'&&l>=13?120:sub.id==='shadow'?(l>=10?'16 combined':'10 combined'):r.maxValue??'See rule',description:r.description});}
  if(sub?.id==='vanguard')resources.push({name:'Shields',value:10*l,description:'Maximum personal Shields from all sources.'});
  const speed=b.baseSpeed+(sub?.id==='sentinel'?10:0)+(talents.some(t=>t.id==='sentinel-t1-a')?10:0);
  const droids=sub?.id==='powertech'?b.droids.slice(0,l>=13?2:1).map((d,i)=>{const ch=sub.droidChassis?.find(c=>c.id===d.chassis);if(!ch)return undefined;const used=d.plating+(d.weapon?3:0)+sumSlots(d.gadgets);const w=weapons.find(w=>w.id===d.weapon);if(w&&ch.id!=='heavy-chassis'&&w.properties.some(p=>p.startsWith('High Recoil')))warnings.push(`Droid ${i+1}: High Recoil requires Heavy Chassis.`);for(const [id,n] of Object.entries(d.gadgets)){const g=gadgets.find(g=>g.id===id);if(g&&n<g.slots)warnings.push(`Droid ${i+1}: ${g.name} requires at least ${g.slots} slots.`);}
    if(d.skills.length!==2)warnings.push(`Droid ${i+1}: choose two skills.`);if(Object.values(d.increases).reduce((a,b)=>a+b,0)!==2*unlocked.length)warnings.push(`Droid ${i+1}: assign ${2*unlocked.length} ASI points.`);return {ch,used,ac:ch.ac+d.plating+(l>=9&&ch.id==='heavy-chassis'?2:0),shields:l>=7?(ch.id==='light-chassis'?12:ch.id==='medium-chassis'?16:20):0};}):[];
  if(droids.reduce((n,d)=>n+(d?.used??0),0)>l&&droids.length)warnings.push('Companion Droids exceed shared Gadget Slots.');
  const gearValues=[armorConfig?.total,...weaponRows.map(w=>w.config.total),...b.items.map(id=>items.find(i=>i.id===id)?.price)];
  const cost=gearValues.reduce<number>((n,v)=>n+(v??0),0);
  const features=[...c.features,...(sub?.features??[])].filter(f=>f.level<=l).sort((a,b)=>a.level-b.level);
  return {c,sub,pb,scores,mods,hp,ac,initiative:mods.Dexterity+(c.id==='smuggler'&&l>=2?2:0),speed,saves,skillBonuses:skillOptions,weaponRows,armorConfig,armor,style,stance,known,grantedForce,allowedForce,activeForce,forcePoints,forceAttack,gadgetSlots,inventorySlots,equipped,inventory,gadgetAttack:pb+mods.Intelligence,talentPoints:unlocked.length,talents,resources,features,warnings,cost,droids,choice,choices};
}
export function buildSummary(b:Build){const s=calculateBuild(b);return [b.name,`Level ${b.level} ${s.c.name}${s.sub?' / '+s.sub.name:''}`,abilities.map(a=>`${a}: ${s.scores[a]} (${signed(s.mods[a])})`).join(' · '),`HP ${s.hp} | AC ${s.ac} | Initiative ${signed(s.initiative)} | Speed ${s.speed}ft | PB +${s.pb}`,`Saves: ${s.saves.map(x=>`${x.name} ${signed(x.bonus)}`).join(', ')}`,`Skills: ${s.skillBonuses.filter(x=>x.proficient||x.expert).map(x=>`${x.name} ${signed(x.bonus)}${x.wisdomBonus!==undefined?` (WIS ${signed(x.wisdomBonus)})`:""}`).join(', ')}`,`Armor: ${s.armor?.name??'Unarmored'}${s.armorConfig?' — '+s.armorConfig.rows.map(r=>r.mod.name).join(', '):''}`, ...s.weaponRows.map(w=>`${w.name}: ${w.spread?'DC '+w.dc:signed(w.attack)}; ${w.damage} ${signed(w.damageModifier)}; ${w.config.rows.map(r=>r.mod.name).join(', ')}`),...s.resources.map(r=>`${r.name}: ${r.value}`),s.style?.name??s.stance?.name??'',`Talents: ${s.talents.map(t=>`${t.tree} T${t.tier}: ${t.description}`).join('; ')}`,`Force${s.known?'':' (inactive)'}: ${s.allowedForce.filter(a=>s.activeForce.some(x=>x.id===a.id)||s.grantedForce.includes(a.id)).map(a=>a.name).join(', ')}`,`Gadgets: ${Object.entries(b.gadgets).map(([id,n])=>`${gadgetCatalog(b).find(g=>g.id===id)?.name??id} (${n} slots)`).join(', ')}`,`Subclass choices: ${s.choice?.options.filter(o=>s.choices.includes(o.id)).map(o=>o.name).join(', ')??''}`,`Inventory gadgets: ${Object.entries(b.inventory).map(([id,n])=>`${gadgetCatalog(b).find(g=>g.id===id)?.name??id} (${n} slots)`).join(', ')}`,`Items: ${items.filter(i=>b.items.includes(i.id)).map(i=>i.name).join(', ')}`, ...s.droids.flatMap((d,i)=>d?[`Droid ${i+1}: ${d.ch.name}, AC ${d.ac}, Shields ${d.shields}, ${d.used} slots; weapon ${weapons.find(w=>w.id===b.droids[i].weapon)?.name??'none'}; gadgets ${Object.entries(b.droids[i].gadgets).map(([id,n])=>`${gadgets.find(g=>g.id===id)?.name??id} (${n})`).join(', ')}`]:[]),`Equipment value (known prices): ${s.cost} cr`,b.notes, ...s.warnings.map(w=>'CHECK: '+w),'Baseline calculations only; conditional effects and unmodeled modifiers require review.'].filter(Boolean).join('\n');}
