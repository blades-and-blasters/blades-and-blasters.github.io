import { FactionInsignia } from "@/components/FactionInsignia";
import { InlineRuleText, RuleTerm } from "@/components/InlineRuleText";
// =============================================================================
// EnemiesPage.tsx — Enemy stat blocks, traits, and faction doctrines
// =============================================================================
import { useEffect, useState } from "react";
import { useSearch } from "wouter";
import { Skull, Search, BookOpen } from "lucide-react";
import { enemies, enemyTraits, type Enemy } from "@/lib/gameData";
import { cn } from "@/lib/utils";

// Preserve the established faction order, but include every faction in the data.
const preferred = ["Droid Forces", "Clones", "Galactic Empire", "Rebel Alliance", "Criminals", "Security Forces", "Force Users", "Beasts"];
const available = [...new Set(enemies.map(e => e.faction))];
const FACTIONS = [...preferred.filter(f => available.includes(f)), ...available.filter(f => !preferred.includes(f))];
const FACTION_ACTIVE: Record<string, string> = {
  "Droid Forces": "border-amber-400/60 bg-amber-400/20 text-amber-300",
  "Clones": "border-sky-400/60 bg-sky-400/20 text-sky-300",
  "Galactic Empire": "border-slate-400/60 bg-slate-400/20 text-slate-300",
  "Rebel Alliance": "border-orange-400/60 bg-orange-400/20 text-orange-300",
  "Force Users": "border-purple-400/60 bg-purple-400/20 text-purple-300",
  "Beasts": "border-emerald-400/60 bg-emerald-400/20 text-emerald-300",
  "Criminals": "border-rose-400/60 bg-rose-400/20 text-rose-300",
  "Security Forces": "border-yellow-400/60 bg-yellow-400/20 text-yellow-300",
  "Traits": "border-slate-400/60 bg-slate-400/20 text-slate-300",
};
const TRAIT_COLORS: Record<string, string> = {
  Overwatch: "text-yellow-400 border-yellow-400/40 bg-yellow-400/10",
  Beast: "text-emerald-400 border-emerald-400/40 bg-emerald-400/10",
  "Dirty Fighter": "text-rose-400 border-rose-400/40 bg-rose-400/10",
  Boss: "text-red-400 border-red-400/40 bg-red-400/10",
  Commander: "text-yellow-400 border-yellow-400/40 bg-yellow-400/10",
  Commando: "text-cyan-400 border-cyan-400/40 bg-cyan-400/10",
  Droid: "text-amber-400 border-amber-400/40 bg-amber-400/10",
  Clone: "text-sky-400 border-sky-400/40 bg-sky-400/10",
  Jedi: "text-blue-400 border-blue-400/40 bg-blue-400/10",
  Sith: "text-red-400 border-red-400/40 bg-red-400/10",
  Fast: "text-green-400 border-green-400/40 bg-green-400/10",
  Imperial: "text-slate-400 border-slate-400/40 bg-slate-400/10",
  Vehicle: "text-slate-400 border-slate-400/40 bg-slate-400/10",
  "Guerrilla Warfare": "text-orange-400 border-orange-400/40 bg-orange-400/10",
};
const FACTION_DOCTRINES: Record<string, { title: string; paragraphs: string[] }> = {
  "Droid Forces": {
    title: "Droid Doctrine",
    paragraphs: [
      "The droid forces of the galaxy fundamentally rely on mass, mass, and more mass. An individual B1 battle droid is comparable to a barely-trained militia, at best. Ten billion B1 droids, attacking relentlessly under tactical and super tactical droid leadership, supported by B2s, droidekas and spider droids, are a very different force.",
      "Droid formations rely on numerical superiority. B1s form the bulk, often directed by a tactical droid. More advanced droids are employed for specialized tasks: commando droids for stealth, spider droids and B2s for heavy assault, and droidekas for mobile heavy firepower.",
      "When present, the tactical droid is a priority target and a force multiplier. It tries to stay alive to direct its allies; eliminating it opens tactical opportunities as the formation loses coordination.",
    ],
  },
  "Clones": {
    title: "Clone Doctrine",
    paragraphs: [
      "The clones are highly trained and well equipped. Troopers form the backbone, with heavy gunners suppressing targets, combat engineers destroying structures and clustered enemies, shieldbearers leading the advance, and sharpshooters engaging priority targets under sergeant leadership.",
      "ARC troopers are rarely present on the frontlines — instead, they are most commonly deployed deep behind enemy lines, performing sabotage and reconnaissance to enable the rest of the clones.",
      "Clone commandos undertake particularly valuable missions, including assassination, destruction of factories and sabotage of starship yards. A four-member commando squad can shape the course of a war.",
    ],
  },
  "Galactic Empire": {
    title: "Imperial Doctrine",
    paragraphs: [
      "The Empire deploys competent infantry supported by specialized vehicles. Stormtroopers advance alongside operational vehicles, sergeants coordinate their fire, and heavy stormtroopers suppress enemies and destroy cover.",
      "Walkers, artillery and armored vehicles provide distinct capabilities. Probe droids scout, AT-DPs support infantry, Occupiers breach defenses, and AT-STs bring heavy weapons to the battlefield. Death and Purge Troopers are reserved for specialist assignments.",
      "Imperial forces excel at sustained mechanized engagements. Disabling their vehicles or isolating their infantry weakens their coordinated advance.",
    ],
  },
  "Rebel Alliance": {
    title: "Rebel Doctrine",
    paragraphs: [
      "Rebel cells are composed of specialists rather than conventional frontline infantry. They rely on reconnaissance, ambushes, prepared demolition charges and concentrated opening attacks. Rocketeers and saboteurs provide anti-vehicle capabilities without Rebel ground combat vehicles.",
      "Rebels are comparatively fragile and lose much of their firepower after expending their limited ordnance. Heavy gunners are uncommon. Cells withdraw once their objective is achieved or an engagement turns against them. Surprise and favorable prepared charge placement can greatly increase the difficulty of an encounter relative to its nominal EP budget.",
      "SpecForce squads combine an Infiltrator, Sniper, Demolitionist and Commander. Each is an independent creature costing 60 EP; the complete four-member squad costs 240 EP. Disrupting their coordination or removing a specialist undermines their available tactics.",
    ],
  },
  "Criminals": {
    title: "Criminal Doctrine",
    paragraphs: [
      "Criminals fight unfairly and opportunistically. Rather than trading fire honorably, they look for any opening: a target who is Prone, Disoriented, Jammed, Tagged, Burning or otherwise impaired. Their Dirty Fighter trait rewards them for exploiting disruption created by the rest of the crew.",
      "Unlike military factions, Criminals are most dangerous in mixed groups. Gangsters provide numbers, Taggers and Saboteurs create action-economy pressure, Smashers and Veterans pin targets in place, and hard hitters like Enforcers, Mercenaries and Underworld Executioners punish anyone who is already compromised.",
      "They are rarely disciplined. Criminals may retreat, scatter or bargain when a fight turns against them. Use cover, ambushes and crossfires freely, but they should feel like underworld professionals and thugs, not a standing army.",
    ],
  },
  "Security Forces": {
    title: "Security Doctrine",
    paragraphs: [
      "Security Forces protect facilities, personnel and restricted areas. Guards hold cover, Riot Officers shield their allies, Suppressors control routes, and Technicians reinforce defensive positions. Overwatch rewards remaining stationary; disrupt their positions rather than advancing through defended lanes.",
      "Patrol Droids detect intruders, Detention Officers seek arrests, and Enforcer Droids displace opponents. Rapid Response Officers protect vulnerable personnel, while Marshals coordinate defensive repositioning and deny rapid escapes. Capture, containment and delaying intruders may matter more than killing them.",
      "Automated Security Turrets cover fixed 90-degree arcs. Clearly establish their firing directions before combat and consider the availability of cover and alternate routes. Entrenched forces and overlapping firing arcs can make an encounter considerably harder than its nominal EP budget."
    ],
  },
  "Beasts": {
    title: "Beast Doctrine",
    paragraphs: [
      "Beasts fight instinctively rather than strategically. Most attack the nearest accessible prey; ambush predators may target isolated creatures. They rarely cooperate across species. Favor same-species packs or solitary predators, and use mixed-species encounters only when the circumstances justify them.",
      "Enraged beasts become more aggressive but easier to hit. Focus fire to avoid leaving several Enraged beasts active at once. Telegraph leaps and grabs, make Skriton facing clear, and give the party a chance to rescue grabbed allies.",
      "Territorial beasts may fight to the death to defend nests or offspring; hunting predators may retreat when seriously threatened. Consider terrain, Surprise, and access to flanking routes when judging encounter difficulty.",
    ],
  },
  "Force Users": {
    title: "Force User Doctrine",
    paragraphs: [
      "Force users are among the most dangerous individual combatants in the galaxy. Their ability to deflect blaster fire, move with superhuman speed, and manipulate the battlefield with the Force makes them a priority target — and a priority threat.",
      "Engaging a Force user in direct combat without preparation is rarely advisable. Coordinated fire from multiple angles, area denial, and disrupting their concentration are the most effective approaches.",
    ],
  },
};
export function StatBlock({ enemy, initialExpanded = false }: { enemy: Enemy; initialExpanded?: boolean }) {
  const [expanded, setExpanded] = useState(initialExpanded);
  const groups = [
    { type: "passive", label: "Passives" },
    { type: "action", label: "Actions" },
    { type: "bonus", label: "Bonus Actions" },
    { type: "reaction", label: "Reactions" },
  ] as const;
  return (
    <div id={`enemy-${enemy.id}`} className="bb-dossier glass-card rounded-lg border border-border/50 overflow-hidden" data-faction={enemy.faction}>
      <button className="w-full text-left p-4 hover:bg-white/5 transition-colors" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <FactionInsignia faction={enemy.faction} />
              <Skull size={14} className="bb-faction-fallback text-muted-foreground shrink-0" />
              <h3 className="text-base font-bold text-foreground" style={{ fontFamily: "Rajdhani, sans-serif" }}>{enemy.name}</h3>
              <span className="text-xs text-muted-foreground">{enemy.size} · {enemy.faction}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {enemy.traits.map(t => <span key={t} className={cn("ability-tag text-[10px]", TRAIT_COLORS[t] ?? "text-slate-400 border-slate-400/40 bg-slate-400/10")}><RuleTerm text={t} category="Enemy traits" focusable={false} /></span>)}
            </div>
          </div>
          <div className="flex gap-3 text-xs text-muted-foreground shrink-0 mono flex-wrap">
            <span><span className="text-foreground/60">AC</span> {enemy.ac}</span>
            <span><span className="text-foreground/60">HP</span> {enemy.hp}{enemy.shields ? <span className="text-sky-400"> (+{enemy.shields} Shields)</span> : null}</span>
            <span><span className="text-foreground/60">Spd</span> {enemy.speed}</span>
            <span>{enemy.encounterPoints === undefined ? "Unrated" : `${enemy.encounterPoints} EP`}</span>
          </div>
        </div>
      </button>
      {expanded && (
        <div className="border-t border-border/30 p-4 space-y-4">
          <div className="grid grid-cols-6 gap-1 text-center">
            {(["STR", "DEX", "CON", "INT", "WIS", "CHA"] as const).map(stat => {
              const val = { STR: enemy.str, DEX: enemy.dex, CON: enemy.con, INT: enemy.int, WIS: enemy.wis, CHA: enemy.cha }[stat];
              const mod = Math.floor((val - 10) / 2);
              return <div key={stat} className="bg-white/5 rounded p-1.5"><div className="text-[10px] text-muted-foreground mono">{stat}</div><div className="text-sm font-bold text-foreground">{val}</div><div className="text-[10px] text-muted-foreground">{mod >= 0 ? "+" : ""}{mod}</div></div>;
            })}
          </div>
          {groups.map(group => {
            const abilities = enemy.actions.filter(a => a.type === group.type);
            if (!abilities.length) return null;
            return <div key={group.type}><div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{group.label}</div><div className="space-y-2">{abilities.map(a => <div key={a.name} className="text-sm"><span className="font-semibold text-foreground">{a.name}. </span><span className="text-muted-foreground"><InlineRuleText text={a.description} /></span></div>)}</div></div>;
          })}
          <div><div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Tactics</div><p className="text-sm text-muted-foreground italic"><InlineRuleText text={enemy.tactics} /></p></div>
          {enemy.doctrineNote && <div><div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Doctrine</div><p className="text-sm text-muted-foreground"><InlineRuleText text={enemy.doctrineNote} /></p></div>}
        </div>
      )}
    </div>
  );
}
export default function EnemiesPage() {
  const urlSearch=useSearch();
  const requested=new URLSearchParams(urlSearch).get("enemy");
  const linked=enemies.find(e=>e.id===requested);
  const [activeTab, setActiveTab] = useState<string>(linked?.faction??FACTIONS[0]??"Traits");
  const [search, setSearch] = useState(linked?.name??"");
  const [trait,setTrait]=useState("");
  const [maxEP,setMaxEP]=useState("");
  const [sort,setSort]=useState("source");
  const [expanded,setExpanded]=useState(Boolean(linked));
  const [printing,setPrinting]=useState(false);
  const tabs = ["All",...FACTIONS,"Traits"];
  const availableTraits=[...new Set(enemies.flatMap(e=>e.traits))].sort();
  useEffect(()=>{const match=enemies.find(e=>e.id===requested);if(match){setActiveTab(match.faction);setSearch(match.name);setTrait("");setMaxEP("");setExpanded(true);}},[requested]);
  useEffect(()=>{if(printing){const frame=requestAnimationFrame(()=>{window.print();setPrinting(false);});return()=>cancelAnimationFrame(frame);}},[printing]);
  const pool=activeTab === "All"?enemies:enemies.filter(e=>e.faction===activeTab);
  const filtered = activeTab === "Traits" ? [] : pool.filter(e => (!search.trim() || `${e.name} ${e.traits.join(" ")} ${e.actions.map(a=>a.name+" "+a.description).join(" ")} ${e.tactics}`.toLowerCase().includes(search.trim().toLowerCase())) && (!trait||e.traits.includes(trait)) && (!maxEP.trim() || (e.encounterPoints!==undefined&&e.encounterPoints<=Number(maxEP))));
  if(sort!=="source")filtered.sort((a,b)=>sort==="name"?a.name.localeCompare(b.name):sort==="hp"?b.hp-a.hp:(a.encounterPoints??Infinity)-(b.encounterPoints??Infinity));
  const doctrine = activeTab !== "Traits" ? FACTION_DOCTRINES[activeTab] : null;
  return (
    <div className="bb-page bb-print-page bb-bestiary">
      <div className="mb-8 bb-print-controls">
        <div className="flex items-center gap-2 mb-2"><span className="ability-tag text-red-400 border-red-400/40 bg-red-400/10">Enemies</span></div>
        <h1 className="text-4xl font-bold text-foreground mb-2" style={{ fontFamily: "Rajdhani, sans-serif" }}>Enemy Compendium</h1>
        <p className="text-muted-foreground max-w-2xl">Stat blocks for common enemies organized by faction, plus trait definitions. Click any entry to expand its full stat block. Encounter Point costs are provisional.</p>
        <div className="section-divider mt-5" />
      </div>
      <div className="bb-faction-tabs flex flex-wrap gap-2 mb-5 bb-print-controls">
        {tabs.map(tab => <button key={tab} onClick={() => { setActiveTab(tab); setSearch(""); setTrait("");setMaxEP(""); }} data-faction={tab} aria-pressed={activeTab === tab} className={cn("bb-faction-tab ability-tag cursor-pointer transition-colors text-sm px-3 py-1", activeTab === tab ? (FACTION_ACTIVE[tab] ?? "border-slate-400/60 bg-slate-400/20 text-slate-300") : "text-muted-foreground border-border hover:text-foreground")}><FactionInsignia faction={tab} size="large"/><span>{tab}<span className="ml-1.5 text-xs opacity-60">({tab === "Traits" ? enemyTraits.length : tab === "All" ? enemies.length : enemies.filter(e => e.faction === tab).length})</span></span></button>)}
      </div>
      {activeTab === "Traits" && <div className="space-y-3">{enemyTraits.map(trait => <div key={trait.id} className="glass-card rounded-lg border border-border/50 p-4"><div className="flex items-center gap-2 mb-2"><span className={cn("ability-tag text-xs font-semibold", TRAIT_COLORS[trait.name] ?? "text-slate-400 border-slate-400/40 bg-slate-400/10")}><RuleTerm text={trait.name} category="Enemy traits" /></span></div><p className="text-sm text-muted-foreground"><InlineRuleText text={trait.description} /></p></div>)}</div>}
      {activeTab !== "Traits" && <>
        {activeTab !== "All" && <div className="bb-faction-banner bb-print-controls" data-faction={activeTab}><FactionInsignia faction={activeTab} size="large"/><h2>{activeTab}</h2></div>}
        <div className="relative mb-5 bb-print-controls"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" /><input type="text" placeholder="Search enemies..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm bg-card border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" /></div>
        <div className="bb-panel mb-4 bb-print-controls"><div className="grid sm:grid-cols-3 gap-3"><label className="text-sm">Trait<select value={trait} onChange={e=>setTrait(e.target.value)} className="bb-input block w-full mt-1"><option value="">All traits</option>{availableTraits.map(t=><option key={t}>{t}</option>)}</select></label><label className="text-sm">Maximum EP<input type="number" min={0} value={maxEP} onChange={e=>setMaxEP(e.target.value)} className="bb-input block w-full mt-1" placeholder="Any"/></label><label className="text-sm">Sort<select value={sort} onChange={e=>setSort(e.target.value)} className="bb-input block w-full mt-1"><option value="source">Original order</option><option value="name">Name</option><option value="ep">EP: low to high</option><option value="hp">HP: high to low</option></select></label></div><div className="flex flex-wrap gap-2 mt-4"><button className="bb-secondary" type="button" onClick={()=>setExpanded(v=>!v)}>{expanded?"Compact view":"Expand all"}</button><button className="bb-secondary" type="button" onClick={()=>{setExpanded(true);setPrinting(true);}}>Print visible statblocks</button><button className="bb-secondary" type="button" onClick={()=>{setSearch("");setTrait("");setMaxEP("");setSort("source");}}>Reset filters</button></div></div>
        <div className="text-xs text-muted-foreground mb-4 mono bb-print-controls">{filtered.length} / {pool.length} enemies</div>
        <div className="space-y-3 mb-8">{filtered.map(enemy => <StatBlock key={`${enemy.id}-${expanded}-${printing}`} enemy={enemy} initialExpanded={expanded||printing} />)}</div>
        {!filtered.length && <div className="text-center py-12 text-muted-foreground mb-8">No enemies match your search.</div>}
        {activeTab === "All" && <div className="grid gap-3">{FACTIONS.map(f=>FACTION_DOCTRINES[f]&&<button key={f} type="button" className="bb-secondary" onClick={()=>setActiveTab(f)}>{FACTION_DOCTRINES[f].title} →</button>)}</div>}
        {doctrine && <div className="bb-doctrine glass-card rounded-xl border border-border/50 p-5" data-faction={activeTab}><div className="flex items-center gap-2 mb-3"><FactionInsignia faction={activeTab}/><BookOpen size={16} className="text-muted-foreground" /><h2 className="text-lg font-bold text-foreground" style={{ fontFamily: "Rajdhani, sans-serif" }}>{doctrine.title}</h2></div><div className="space-y-3">{doctrine.paragraphs.map((p, i) => <p key={i} className="text-sm text-muted-foreground leading-relaxed"><InlineRuleText text={p} /></p>)}</div></div>}
      </>}
    </div>
  );
}
