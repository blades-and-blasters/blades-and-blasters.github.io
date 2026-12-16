import { exposureLevels } from "./environmentalHazards";
import { combatRule, coreMechanic, conditionDefinitions, suppliesDefinition } from "./ruleSections";
import { classes, weaponProperties, enemyTraits, forceAbilities, gadgets, lightsaberStances, fightingStyles, shipWeaponMounts, coreRules, weaponModifications, armorModifications, speederModules } from "./gameData";
export interface GlossaryEntry { id:string; term:string; definition:string; category:string; href:string; aliases?:string[] }
const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const entry=(term:string,definition:string,category:string,href:string,aliases:string[]=[]):GlossaryEntry=>({id:slug(term),term,definition,category,href,aliases});
const rules=(term:string,definition:string,aliases:string[]=[])=>entry(term,definition,"Core rules","/rules",aliases);
// Environmental exposure is not the combat Exposure targeting rule.
const environmentalExposure=entry("Environmental Exposure",`Prolonged unprotected exposure: ${exposureLevels.map(x=>`${x.severity}: CON DC ${x.dc} every ${x.interval}`).join("; ")}. A failed save adds one stack of Exhaustion. Appropriate protection removes the relevant save. Hazards with their own damage, save or timing use their stated rules instead.`,"Environmental hazards","/environmental-hazards#exposure");
export type RuleTextContext = "general" | "environmental";
const manual:GlossaryEntry[]=[
 entry("Encounter Points","GM-facing enemy costs used to build encounters. A Standard budget sums each PC’s level-based contribution (5 × level + 0.25 × max(0, level − 5) × (level − 18)). Apply the difficulty percentage to the unrounded sum and round down once; costs and difficulty are provisional.","Game Master","/encounter-calculator",["Encounter Point","EP"]),
 rules("Action","Your primary activity on a turn; an ability's activation text determines whether it consumes an Action."),
 rules("Extra Attack","Allows multiple individual attacks in the same Action, as specified by the granting feature."),
 rules("Attack","An individual attack roll or attack substitution. Extra Attack may allow several attacks within an Action; a hit is a successful attack."),
 rules("Bonus Action","A separate activity available once per turn by default; only features that permit it use it.",["Bonus Actions"]),
 rules("Reaction","A response to a specified trigger, normally outside your own turn. Refreshes at your next turn's start; specific features may override this.",["Reactions"]),
 rules("Free Action","An effect that does not consume the normal Action or Bonus Action; its own trigger and limits still apply."),
 rules("Advantage",coreMechanic("Advantage and Disadvantage")),
 rules("Disadvantage",coreMechanic("Advantage and Disadvantage")),
 rules("Critical Hit","Every natural result within the applicable critical range automatically hits; roll damage dice twice. Specific features may expand the range.",["Critical Hits"]),
 rules("Cover",combatRule("cover")),
 rules("Light Cover",combatRule("cover").split("\n\n")[1],["Half Cover","Half-Cover"]),
 rules("Heavy Cover",combatRule("cover").split("\n\n")[2],["Three-Quarters Cover","Three Quarter Cover","Three-Quarter Cover","3/4ths cover","3/4 cover"]),
 rules("Total Cover",combatRule("cover").split("\n\n")[3],["Full Cover"]),
 rules("Exposure",combatRule("exposure")),
 rules("Line of Sight",combatRule("line-of-sight")),
 rules("Displacement","Forced movement ends at a suitable obstruction and does not provoke Opportunity Attacks.",["Forced Movement"]),
 rules("Opportunity Attack","A melee attack using a Reaction when a creature leaves melee reach without Disengaging.",["Opportunity Attacks"]),
 rules("Difficult Terrain","Each foot traveled costs two feet of movement."),
 rules("Elevation","At least 5ft of height advantage gives +1 to ranged attack rolls and +10ft to applicable ranged distances."),

 rules("Shields","Personal Shields are Temporary HP and expire after ten minutes unless otherwise specified. Starship Shields have separate rules."),
 rules("Darkvision","See in dim light as bright light and darkness as dim light within the listed range; no color in darkness."),
 rules("Blindsense","Perceive surroundings within the listed range without relying on sight."),
 rules("Concentration",combatRule("concentration"),["Concentrate","Concentrating"]),
 rules("Exhaustion",combatRule("exhaustion")),
 rules("Collective Check",coreMechanic("Collective Rolls"),["Collective Checks","Collective Rolls"]),
 rules("Saving Throw",combatRule("saving-throws"),["Saving Throws"]),
 rules("Death Saving Throw",combatRule("death"),["Death Saving Throws","Death Save","Death Saves"]),
 rules("Dash","Dashing doubles movement speed at the cost of your Action.",["Dashing"]),
 rules("Disengage","Leaving an enemy’s melee range without Disengaging triggers an Opportunity Attack.",["Disengaging"]),
 rules("Ability Score Improvement",coreMechanic("Ability Score Improvement (ASI)"),["ASI","ASIs","Ability Score Improvements"]),
 entry("Fighting Style","Troopers and Bounty Hunters choose a Fighting Style available to their class. Troopers may change their selection on a Short Rest from level 7.","Fighting styles","/stances",["Fighting Styles"]),
 entry("Lightsaber Stance","Force-sensitive classes choose a Lightsaber Stance. Jedi Knights may change their selection on a Short Rest from level 7.","Lightsaber stances","/stances",["Lightsaber Stances"]),
 entry("Overwatch (Sniper)",classes.find(c=>c.id==='agent')!.subclasses.find(s=>s.id==='sniper')!.features.find(f=>f.name==='Overwatch')!.description,"Subclass mechanics","/classes/agent/sniper"),
 rules("Resistance","Resistance X reduces every incoming damage instance by X, to a minimum of 0, after saving throw damage reductions and before Shields or HP."),
 rules("Immunity","No damage from the specified source."),
 rules("Short Rest",coreMechanic("Short Rest vs. Long Rest"),["Short Rests"]),
 rules("Long Rest",coreMechanic("Short Rest vs. Long Rest"),["Long Rests"]),
 rules("Supplies",suppliesDefinition),
 entry("Talent","A subclass-specific advancement choice. Gain a Talent Point at levels 4, 8, 12 and 16 alongside an ASI.","Advancement","/talent-trees",["Talents","Talent Point"]),
 entry("Force Points","The resource spent to activate Force Abilities. Capacity and recovery depend on class and subclass.","Resources","/force-abilities",["FP"]),
 entry("Focus","Jedi Knight Focus is generated by successful attacks. Shadow Focus instead shares a paired resource with Impulse. Consult the relevant class.","Resources","/classes"),
 entry("Gadget Slots","Equipped Gadget capacity; individual Gadgets may require multiple slots. Expending uses does not free their equipped slots.","Resources","/gadgets"),
 entry("Gadget Inventory","Total retained Gadget capacity, including equipped Gadgets. Swap equipment on a Long Rest or during one hour of downtime with access to stored inventory.","Resources","/gadgets"),
 entry("Mutagenic Overload","An enhanced effect of an Alchemist’s Mutagenic Ability; see that ability and the Alchemical Horror rules.","Subclass mechanics","/classes/sith-inquisitor/alchemist",["Mutagenic Overloads"]),
 entry("System Critical","A critical effect on a ship's systems. Consult the ship rules for the affected system and its consequences.","Starships","/ships",["Systems Criticals","System Criticals"]),
];
// Prefer curated disambiguations, then authoritative rule data. Never duplicate a term's id.
const generated:GlossaryEntry[]=[
 ...conditionDefinitions.map(x=>entry(x.name,x.description,"Conditions","/rules")),
 ...weaponProperties.map(x=>entry(x.name,x.description,"Weapon properties","/weapons")),
 ...weaponModifications.map(x=>entry(x.name,`${x.slots} slot(s) · ${x.compatibility}\n${x.description}`,"Weapon modifications","/weapons")),
 ...armorModifications.map(x=>entry(x.name,`${x.slots} slot(s) · ${x.compatibility}\n${x.description}`,"Armor modifications","/armor")),
 ...speederModules.map(x=>entry(`Speeder ${x.name}`,`${x.slots} slot(s) · ${x.description}`,"Speeder modules","/speeders")),
 ...enemyTraits.map(x=>entry(x.name,x.description,"Enemy traits","/enemies")),
 ...coreRules.map(x=>entry(x.title,x.title==="Environmental Destruction"?combatRule("environmental-destruction"):x.description,"Core rules","/rules")),
 ...shipWeaponMounts.map(x=>entry(x.name,x.description,"Starships","/ships")),
 ...lightsaberStances.map(x=>entry(x.name,x.description,"Lightsaber stances","/stances")),
 ...fightingStyles.map(x=>entry(x.id==="suppressor"?`${x.name} (Fighting Style)`:x.name,x.description,"Fighting styles","/stances")),
 ...classes.flatMap(c=>[
   ...c.resources.map(r=>entry(r.name,r.description,"Resources",`/classes/${c.id}`)),
   ...c.subclasses.flatMap(s=>s.classResource?[entry(s.classResource.name,s.classResource.description,"Resources",`/classes/${c.id}/${s.id}`)]:[]),
 ]),
 ...forceAbilities.map(x=>entry(x.name,`${x.cost} · ${x.actionType}${x.range?` · ${x.range}`:""}\n${x.description}`,"Force abilities","/force-abilities")),
 ...gadgets.map(x=>entry(x.name,`${x.slots} slot(s) · ${x.uses} uses\n${x.description}`,"Gadgets","/gadgets")),
];
const unique=new Map<string,GlossaryEntry>();
for(const x of [...manual,...generated]) if(!unique.has(x.id)) unique.set(x.id,x);
for(const [id,alias] of [["adaptive-suspension","Load Distribution"],["combined-arsenal","Gadgeteer"]]){const e=unique.get(id);if(e)e.aliases=[...(e.aliases??[]),alias];}
export const glossary=[...unique.values()].sort((a,b)=>a.term.localeCompare(b.term));
// Retain glossary IDs for saved search entries and old URLs, but link to source pages.
export function glossaryHref(g?:GlossaryEntry):string {
 if(!g)return "/rules";
 if(g.category==="Conditions")return `/rules#condition-${g.id}`;
 if(g.category==="Armor modifications"){const m=armorModifications.find(m=>m.name===g.term);return m?`/armor?mod=${m.id}`:g.href;}
 if(g.category==="Weapon modifications"){const m=weaponModifications.find(m=>m.name===g.term);return m?`/weapons?mod=${m.id}`:g.href;}
 if(g.category==="Gadgets"){const m=gadgets.find(m=>m.name===g.term);return m?`/gadgets?gadget=${m.id}`:g.href;}
 if(g.id==="system-critical")return "/ships#systems-criticals";
 if(g.category==="Speeder modules")return "/speeders#speeder-modules";
 if(g.href!=="/rules")return g.href;
 const exact:Record<string,string>={cover:"cover","light-cover":"cover","heavy-cover":"cover","total-cover":"cover",exposure:"exposure","line-of-sight":"line-of-sight",concentration:"concentration",exhaustion:"exhaustion","saving-throw":"saving-throws","death-saving-throw":"death","critical-hit":"attack-resolution",resistance:"damage",shields:"damage",immunity:"damage",displacement:"movement","opportunity-attack":"movement","difficult-terrain":"movement",dash:"movement",elevation:"terrain",darkvision:"senses",blindsense:"senses",action:"turn-structure","bonus-action":"turn-structure",reaction:"turn-structure","extra-attack":"turn-structure","free-action":"turn-structure",attack:"attack-resolution",disengage:"standard-actions","environmental-destruction":"environmental-destruction",advantage:"core-advantage-and-disadvantage",disadvantage:"core-advantage-and-disadvantage","short-rest":"core-short-rest-vs-long-rest","long-rest":"core-short-rest-vs-long-rest","collective-check":"core-collective-rolls","ability-score-improvement":"core-ability-score-improvement-asi-"};
 return exact[g.id]?`/rules#${exact[g.id]}`:g.href;
}
// Prose matching is deliberately conservative. Explicit RuleTerm labels and glossary
// search still expose excluded entries (including ambiguous property and trait names).
const excluded=new Set(["action","attack","light","heavy","reach","droid","clone","commando","fast","commander","boss","energy","focus","rage","balance","heat","shields","fp","reaction","resistance","immunity","talent","blaster","defense","suppressor","fear","drain","slow","overload","vehicle","imperial","beast","bodyguard","overwatch","jetpack","flamethrower","versatile","luminous","melting","finesse","blast","clumsy","loading","electrified","wither","interceptor","brawler","duelist","ambusher","grenadier","flanker","skirmisher"]);
// Explicitly capitalized property, Gadget and style names are useful in rules prose, but
// lower-case uses (e.g. loading cargo or a clumsy leap) are ordinary language.
const capitalizedTerms=new Set(["versatile","luminous","melting","finesse","blast","clumsy","loading","electrified","jetpack","flamethrower","bodyguard","wither","interceptor","brawler","duelist","ambusher","grenadier","flanker","skirmisher"]);
const names=new Map<string,GlossaryEntry>();
for(const x of glossary) if(!excluded.has(x.id)||capitalizedTerms.has(x.id)) for(const n of [x.term,...(x.aliases??[])]) if(n.length>2&&!names.has(n.toLowerCase())) names.set(n.toLowerCase(),x);
// Explicit environmental wording also works on equipment and other pages.
names.set("environmental exposure",environmentalExposure);
const environmentalRuleIds=new Set(["advantage","disadvantage","saving-throw","death-saving-throw","exhaustion","cover","light-cover","heavy-cover","total-cover","line-of-sight","displacement","difficult-terrain","darkvision","blindsense","concentration","supplies","bonus-action","extra-attack","free-action","opportunity-attack","action","reaction","dash","disengage","blast"]);
const escapeRegex=(s:string)=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
// Explicit word boundaries also work for punctuation-ending labels, e.g. (Sniper).
const pattern=`(?<![\\w])(${[...names.keys()].sort((a,b)=>b.length-a.length).map(escapeRegex).join("|")})(?![\\w])`;
function contextualMatch(entry:GlossaryEntry,part:string,before:string,after:string):boolean {
 if(capitalizedTerms.has(entry.id)&&part!==entry.term&&part!==part.toUpperCase())return false;
 if(entry.id==="cover") {
   if(/^\s+(?:identit(?:y|ies)|stor(?:y|ies)|names?|fire|letters?|charges?|art|songs?|versions?|up|for (?:a transport|the transport|each other)|(?:an?|the) (?:extraction|escape|retreat|route|advance|area|doorway|entrance|exit)|either|[0-9])/i.test(after))return false;
   if(/(?:mounts?|weapons?|arcs?)\s+$/i.test(before)&&/^\s+(?:either|[0-9])/i.test(after))return false;
 }
 if(entry.id==="loading"&&/^\s+(?:cargo|supplies|equipment|a ship|the ship|crates)\b/i.test(after))return false;
 if(entry.id==="jetpack"&&/^\s+charge\b/i.test(after))return false;
 if(entry.id==="clumsy"&&/^\s+leap\b/i.test(after))return false;
 if(entry.id==="concentration"&&/^\s+(?:of fire|fire|attacks?|on one target)\b/i.test(after))return false;
 // The named combat rule uses capitalized Exposure. Ordinary prose about
 // exposure is not automatically a reference to combat targeting.
 if(entry.id==="exposure"&&(part!=="Exposure"||/^\s+to\b/i.test(after)||/\b(?:environmental|prolonged|unprotected|radiation|inhalation|cold|heat|severe|moderate|extreme)\s+$/i.test(before)))return false;
 return true;
}
export function splitRuleText(text:string, context:RuleTextContext="general"):{text:string;entry?:GlossaryEntry}[]{
 const parts:{text:string;entry?:GlossaryEntry}[]=[];
 // Link only the first occurrence of a term per paragraph; retain exact text and
 // permit a new link when a separate paragraph discusses the same mechanic.
 for(const paragraph of text.split(/(\n\s*\n)/)) {
  const seen=new Set<string>();let end=0;
  for(const match of paragraph.matchAll(new RegExp(pattern,"gi"))) {
   const start=match.index!;const part=match[0];let entry=names.get(part.toLowerCase())!;
   const before=paragraph.slice(0,start),after=paragraph.slice(start+part.length);
   if(entry.id==="exposure" && (context==="environmental"||/\b(?:environmental|prolonged|unprotected|radiation|inhalation|cold|heat)\s+$/i.test(before))) entry=environmentalExposure;
   // In environmental prose only actual rules, conditions and explicitly named
   // armor upgrades are annotated; unrelated ability names are ordinary words.
   if(context==="environmental"&&entry.id!==environmentalExposure.id&&entry.category!=="Conditions"&&!environmentalRuleIds.has(entry.id)&&!(entry.category==="Armor modifications"&&part===entry.term))continue;
   // A generic reference to contact with a tactical hazard is not an exposure interval.
   if(entry.id===environmentalExposure.id&&/^\s*(?:on|upon)\s*$/i.test(before))continue;
   if(seen.has(entry.id)||!contextualMatch(entry,part,before,after))continue;
   if(start>end)parts.push({text:paragraph.slice(end,start)});
   parts.push({text:part,entry});seen.add(entry.id);end=start+part.length;
  }
  if(end<paragraph.length)parts.push({text:paragraph.slice(end)});
 }
 return parts;
}
