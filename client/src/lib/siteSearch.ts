import * as data from './gameData';
import { beginnerGuideHref, beginnerGuideTitle, beginnerGuideIntro, beginnerTopics, beginnerChecklist } from './game-data/beginner-guide';
import { environmentalHazards, environmentalRules, vehicleHazardRows, vehicleHazardRules, starshipHazards, starshipHazardRules } from './environmentalHazards';
import { glossary, glossaryHref } from './glossary';
import { playerQuickReference, gmQuickReference } from './quickReference';
import { pregeneratedCharacters } from './pregeneratedCharacters';
import { coreMechanics, combatRules } from './ruleSections';

export interface SearchEntry { id: string; title: string; category: string; href: string; body: string; keywords: string }
const entries: SearchEntry[] = [];
// Keep source values intact; labels are only presentation. Nested fields are indexed too.
export function readableFields(value: unknown): string {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'object') return String(value);
  if (Array.isArray(value)) return value.map(readableFields).filter(Boolean).join('\n');
  return Object.entries(value).filter(([key]) => key !== 'id').map(([key, v]) => {
    const label = key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase());
    return `${label}: ${readableFields(v)}`;
  }).join('\n');
}
function add(category: string, key: string, title: string, href: string, value: unknown, keywords = '') {
  entries.push({id: `${category}:${key}`, title, category, href, body: typeof value === 'string' ? value : readableFields(value), keywords});
}
function list(category: string, href: string, values: readonly { id?: string; name?: string; title?: string }[]) {
  values.forEach((v, i) => add(category, `${href.split("#")[0]}:${v.id ?? v.name ?? v.title ?? i}:${i}`, v.name ?? v.title ?? String(i+1), href, v));
}
export const pageDirectory = [
  ['Home','/'], ['Getting Started','/getting-started'], ['Choose a Class','/choose-a-class'], ['Rules Search','/search'],
  ['Player Guide','/player-guide'], ['Quick Reference','/quick-reference'], ['Coming from 5e?','/coming-from-5e'], ['Core Rules','/rules'], ['Environmental Hazards','/environmental-hazards'],
  ['Character Creation','/character-creation'], ['Character Workshop','/character-workshop'], ['Pregenerated Characters','/pregenerated-characters'], ['Classes','/classes'], ['Talent Trees','/talent-trees'], ['Styles','/stances'], ['Force Abilities','/force-abilities'], ['Gadgets','/gadgets'], ['Skills','/skills'], ['Templates','/templates'],
  ['Weapons','/weapons'], ['Armor','/armor'], ['Items','/items'], ['Configuration Calculator','/configuration-calculator'], ['Equipment Comparison','/equipment-comparison'], ['Speeders','/speeders'], ['Ships','/ships'], ['GM Guide','/gm-guide'], ['GM Quick Reference','/gm-quick-reference'], ['Enemies','/enemies'], ['Encounter Calculator','/encounter-calculator'], ['Operation Planner','/operation-planner'], ['Merchant Generator','/merchant-generator'], ['Galactic Sector Tracker','/galactic-sector-tracker'], ['Planet Generator','/planet-generator'], ['Faction Tracker','/faction-tracker'], ['Changelog','/changelog'],
] as const;
const canonicalPage: Record<string,string> = {
  "/choose-a-class":"/classes", "/equipment-comparison":"/configuration-calculator?mode=compare",
  "/coming-from-5e":"/getting-started?guide=5e", "/gm-quick-reference":"/quick-reference?audience=gm", "/skills":"/rules#skills",
};
for (const [label, href] of pageDirectory) add('Pages', href, label, canonicalPage[href]??href, href==='/faction-tracker'?'Track faction power, territorial influence, leadership, modus operandi, motivations, relationships and party disposition.':href==='/planet-generator'?'Generate worlds, names, planetary conditions, environmental hazards, local trade, laws and services, points of interest, and events linked to merchants and operations.':href==='/galactic-sector-tracker'?'Manage campaign regions, political control, factions, trade, security, market events and merchant defaults.':`Open ${label}.`);
add('Pages','beginner-guide',beginnerGuideTitle,beginnerGuideHref,beginnerGuideIntro,'new player beginner first session tabletop RPG TTRPG dice character sheet onboarding');
for (const topic of beginnerTopics) {
  const body = topic.supplement === 'checklist' ? topic.body + '\n\n' + beginnerChecklist.flatMap(group=>group.items.map(item=>item.label)).join('\n') : topic.body;
  add('Beginner guide',topic.id,topic.title,`${beginnerGuideHref}#beginner-${topic.id}`,body,'new player onboarding');
}
add('Pages','intelligence-dossier','Intelligence Dossier','/operation-planner?tab=dossier','Track leads, clues, rumors and evidence; award information from encounters and export a player-facing dossier or Roll20 handout.','intelligence information reward clue dossier handout');
for (const c of data.classes) {
  const href = `/classes/${c.id}`;
  const {features, subclasses, ...overview} = c;
  add('Classes', c.id, c.name, href, overview);
  features.forEach((f,i) => add('Class features', `${c.id}:${i}`, f.name, `${href}?feature=${i}`, f, c.name));
  for (const s of subclasses) {
    const subHref = `${href}/${s.id}`;
    const {features: fs, ...summary} = s;
    add('Subclasses', s.id, s.name, subHref, summary, c.name);
    fs.forEach((f,i) => add('Subclass features', `${s.id}:${i}`, f.name, `${subHref}?feature=${i}`, f, `${c.name} ${s.name}`));
    for (const [key, values] of Object.entries(s)) {
      if (!Array.isArray(values) || key === 'features') continue;
      values.forEach((v,i) => { if (v && typeof v === 'object' && 'name' in v) add('Subclass options', `${s.id}:${key}:${i}`, String(v.name), subHref, v, `${c.name} ${s.name} ${key}`); });
    }
    const guide = data.playerSubclassGuides[s.id];
    if (guide) add('Subclass guides', s.id, `${s.name} guide`, `/player-guide?chapter=subclass-guides&subclass=${s.id}`, guide, c.name);
  }
}
for (const t of data.talentTrees) {
 const parent = data.classes.find(c=>c.subclasses.some(s=>s.id===t.id));
 const talentHref = parent ? `/classes/${parent.id}/${t.id}?view=talents` : `/talent-trees?tab=${encodeURIComponent(t.id)}`;
 for (const tier of t.tiers) tier.options.forEach((option,i) => add('Talents', `${t.id}:${tier.tier}:${i}`, option.name || `${t.name} — Tier ${tier.tier}, option ${i===0?'A':'B'}`, `${talentHref}&talent=${encodeURIComponent(option.id)}`, option, `${t.name} tier ${tier.tier}`));
}
for(const a of data.forceAbilities) add('Force Abilities',a.id,a.name,`/force-abilities?ability=${encodeURIComponent(a.id)}`,a);
for(const g of data.gadgets) add('Gadgets',g.id,g.name,`/gadgets?gadget=${encodeURIComponent(g.id)}`,g);
for(const w of data.weapons) add('Weapons',w.id,w.name,`/weapons?weapon=${encodeURIComponent(w.id)}`,w);
list('Weapon properties','/weapons',data.weaponProperties);
for(const m of data.weaponModifications) add('Weapon modifications',m.id,m.name,`/weapons?mod=${encodeURIComponent(m.id)}`,m);
for(const a of data.armors) add('Armor',a.id,a.name,`/armor?armor=${encodeURIComponent(a.id)}`,a);
for(const m of data.armorModifications) add('Armor modifications',m.id,m.name,`/armor?mod=${encodeURIComponent(m.id)}`,m,m.id==='load-distribution'?'Load Distribution':'');
const itemAliases: Record<string,string> = { "forgery-kit":"Forgery Kit", nvgs:"NVGs", firestarter:"Firestarter", handcuffs:"Handcuffs", goggles:"Goggles" };
for (const item of data.items) add('Items',item.id,item.name,`/items?item=${encodeURIComponent(item.id)}`,item,itemAliases[item.id] ?? '');
data.skills.forEach((skill,i)=>add('Skills',`/skills:${skill.name}:${i}`,skill.name,'/rules#skills',skill));
list('Fighting styles','/stances',data.fightingStyles);
list('Lightsaber stances','/stances',data.lightsaberStances);
list('Speeders','/speeders',data.speeders);
list('Speeder modules','/speeders#speeder-modules',data.speederModules);
list('Ships','/ships',data.ships);
list('Ship modules','/ships#ship-modules',data.shipModules);
list('Ship weapon mounts','/ships',data.shipWeaponMounts);
list('Systems criticals','/ships#systems-criticals',data.systemsCriticals);
list('Enemy traits','/enemies',data.enemyTraits);
for(const e of data.enemies) {
  add('Enemies',e.id,e.name,`/enemies?enemy=${encodeURIComponent(e.id)}`,e,e.faction);
  e.actions.forEach((a,i)=>add('Enemy abilities',`${e.id}:${i}`,a.name,`/enemies?enemy=${encodeURIComponent(e.id)}`,a,`${e.name} ${e.faction}`));
}
for(const r of coreMechanics) add('Rules',`core:${r.title}`,r.title,`/rules#core-${r.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`,r.content);
for(const r of combatRules) add('Rules',`combat:${r.id}`,r.title,`/rules#${r.id}`,r.content);
// specialRules is an empty legacy export retained for snapshot compatibility.
for(const c of data.conditions) add('Conditions',c.name,c.name,`/rules#condition-${c.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`,c.description);
list('Rules','/weapons',data.weaponModificationRules); list('Rules','/armor',data.armorModificationRules); list('Rules','/speeders#speeder-rules',data.speederRules);
for(const [key, text] of Object.entries(data.shipRules)) add('Ship rules',key,key.replace(/([a-z])([A-Z])/g,'$1 $2'),'/ships',text);
add('Rules','supplies','Supplies','/rules',data.suppliesSystem);
for(const [category, href, chapters] of [['Player guide','/player-guide',data.playerGuide],['GM guide','/gm-guide',data.gmGuide]] as const) for(const c of chapters) add(category,c.id,c.title,`${href}?chapter=${encodeURIComponent(c.id)}`,c.description);
for(const [category, href, groups] of [['Player Quick Reference','/quick-reference',playerQuickReference],['GM Quick Reference','/gm-quick-reference',gmQuickReference]] as const) for(const group of groups) for(const s of group.sections) add(category,s.id,s.title,`${canonicalPage[href]??href}#${s.id}`,s.body,group.title);
for(const g of glossary) add('Glossary',g.id==='adaptive-suspension'?'load-distribution':g.id==='combined-arsenal'?'gadgeteer':g.id,g.term,glossaryHref(g),g.definition,`${g.category} ${(g.aliases??[]).join(' ')}`);
for(const h of environmentalHazards) add('Environmental hazards',h.id,h.name,`/environmental-hazards#hazard-${h.id}`,h,`${h.layer} ${h.category} ${h.id.replace(/-/g," ")}`);
for(const h of starshipHazards) add('Environmental hazards',h.id,h.name,`/environmental-hazards#hazard-${h.id}`,h,`starship spaceflight ship ${h.layer} ${h.category} ${h.id.replace(/-/g," ")}`);
add('Environmental hazards','starship-hazards','Starship and spaceflight hazards','/environmental-hazards#starship-hazards',starshipHazardRules,'ship space combat asteroid ion nebula');
add('Environmental hazards','exposure','Environmental exposure rules','/environmental-hazards#exposure',environmentalRules);
add('Environmental hazards','vehicle-travel','Vehicle travel and landing','/environmental-hazards#vehicle-travel',vehicleHazardRules,'speeder starship piloting');
for(const row of vehicleHazardRows) add('Environmental hazards',`vehicle:${row.hazardId}`,`${row.name} — Vehicle effects`,`/environmental-hazards#vehicle-hazard-${row.hazardId}`,row,'strategic travel landing speeder starship piloting');
for(const p of pregeneratedCharacters) add('Pregenerated characters',p.id,p.name,'/pregenerated-characters',p,`${p.className} ${p.subclass}`);
add('Player guide','5e','Coming from 5e?','/getting-started?guide=5e',data.comingFrom5eGuide);
export const searchEntries: readonly SearchEntry[] = entries;
export const searchCategories = [...new Set(entries.map(e => e.category))].sort();
const searchable = entries.map(entry => ({entry, title: entry.title.toLowerCase(), words: `${entry.title} ${entry.category} ${entry.keywords} ${entry.body}`.toLowerCase()}));
export function searchSite(query: string, category = '', saved?: ReadonlySet<string>): SearchEntry[] {
  const q = query.trim().toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  return searchable.filter(x => (!category || x.entry.category === category) && (!saved || saved.has(x.entry.id)) && terms.every(term=>x.words.includes(term)))
    .sort((a,b)=> {
      const rank=(x:typeof a)=>!q?0:x.title===q?4:x.title.startsWith(q)?3:x.title.includes(q)?2:terms.every(t=>x.title.includes(t))?1:0;
      return rank(b)-rank(a) || a.title.localeCompare(b.title) || a.entry.id.localeCompare(b.entry.id);
    }).map(x=>x.entry);
}
