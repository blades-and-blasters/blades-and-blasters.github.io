// Weapons reference — weapon statistics, properties and modular customization.
import { useEffect, useState } from "react";
import { Link, useSearch } from "wouter";
import { Sword, Zap, Wrench, BookOpen } from "lucide-react";
import { weapons, weaponProperties, weaponModifications, weaponModificationRules, isWeaponModificationCompatible, type WeaponCategory } from "@/lib/gameData";
import { cn } from "@/lib/utils";
import { InlineRuleText, RuleTerm } from "@/components/InlineRuleText";
type Tab = WeaponCategory | "properties" | "modifications";
const tabs = [
  { id: "lightsaber", label: "Lightsabers", icon: <Zap size={15} />, color: "text-blue-400 border-blue-400/40 bg-blue-400/10" },
  { id: "blaster", label: "Blasters", icon: <Sword size={15} />, color: "text-amber-400 border-amber-400/40 bg-amber-400/10" },
  { id: "vibroweapon", label: "Vibroweapons", icon: <Wrench size={15} />, color: "text-green-400 border-green-400/40 bg-green-400/10" },
  { id: "properties", label: "Properties", icon: <BookOpen size={15} />, color: "text-violet-400 border-violet-400/40 bg-violet-400/10" },
  { id: "modifications", label: "Modifications", icon: <Wrench size={15} />, color: "text-cyan-400 border-cyan-400/40 bg-cyan-400/10" },
] as const;
const categories = Array.from(new Set(weaponModifications.map(m => m.category)));
export default function WeaponsPage() {
  const urlSearch=useSearch();
  const params=new URLSearchParams(urlSearch);
  const requestedWeapon=weapons.find(w=>w.id===params.get("weapon"));
  const requestedMod=weaponModifications.find(m=>m.id===params.get("mod"));
  const [activeTab, setActiveTab] = useState<Tab>(requestedMod?"modifications":requestedWeapon?.category??"lightsaber");
  const [selectedWeapon, setSelectedWeapon] = useState("");
  const [query, setQuery] = useState(requestedMod?.name??"");
  const [catalogueQuery,setCatalogueQuery]=useState(requestedWeapon?.name??"");
  useEffect(()=>{if(requestedWeapon){setActiveTab(requestedWeapon.category);setCatalogueQuery(requestedWeapon.name);}if(requestedMod){setActiveTab("modifications");setSelectedWeapon("");setQuery(requestedMod.name);}},[requestedWeapon,requestedMod]);
  const [sort,setSort]=useState("source");
  const visibleWeapons=weapons.filter(w=>w.category===activeTab&&`${w.name} ${w.damage} ${w.range??""} ${w.properties.join(" ")} ${w.notes??""}`.toLowerCase().includes(catalogueQuery.trim().toLowerCase()));
  if(sort!=="source")visibleWeapons.sort((a,b)=>sort==="name"?a.name.localeCompare(b.name):(a.price??Infinity)-(b.price??Infinity));
  const weapon = weapons.find(w => w.id === selectedWeapon);
  const matching = weaponModifications.filter(m => (!weapon || isWeaponModificationCompatible(weapon, m)) && `${m.name} ${m.description} ${m.compatibility}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="p-6 lg:p-8 max-w-5xl">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2" style={{ fontFamily: "Rajdhani, sans-serif" }}>Weapons</h1>
        <p className="text-muted-foreground max-w-2xl">Lightsabers, blasters, vibroweapons, their properties and specialized Modifications.</p>
        <div className="section-divider mt-5" />
      </header>
      <div className="flex gap-2 flex-wrap mb-6" aria-label="Weapon reference sections">
        {tabs.map(tab => <button key={tab.id} type="button" aria-pressed={activeTab === tab.id} onClick={() => {setActiveTab(tab.id);setCatalogueQuery("");}} className={cn("flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border", activeTab === tab.id ? tab.color : "text-muted-foreground border-border hover:text-foreground")}>{tab.icon}{tab.label}</button>)}
      </div>
      {activeTab !== "properties" && activeTab !== "modifications" && <>
        <div className="bb-panel grid sm:grid-cols-[1fr_auto] gap-3 mb-4"><label className="text-sm">Search weapons<input className="bb-input block w-full mt-1" type="search" value={catalogueQuery} onChange={e=>setCatalogueQuery(e.target.value)} placeholder="Name, damage, range or property"/></label><label className="text-sm">Sort<select className="bb-input block w-full mt-1" value={sort} onChange={e=>setSort(e.target.value)}><option value="source">Original order</option><option value="name">Name</option><option value="price">Price: low to high</option></select></label><p className="text-sm text-muted-foreground">{visibleWeapons.length} weapons shown</p><Link href="/configuration-calculator?mode=compare" className="text-sm text-primary hover:underline">Compare weapons →</Link></div>
        <div className="glass-card rounded-xl overflow-x-auto border border-border/50 mb-6">
          <table className="w-full text-sm text-left">
            <thead className="bg-card/50 text-xs text-muted-foreground uppercase tracking-wider"><tr>{["Name", "Damage", ...(activeTab === "blaster" ? ["Range"] : []), "Slots", "Price", "Properties"].map(label => <th key={label} className="px-4 py-3">{label}</th>)}</tr></thead>
            <tbody>{visibleWeapons.map(w => <tr key={w.id} className="border-t border-border/30 hover:bg-card/50">
              <td className="px-4 py-3 font-bold whitespace-nowrap">{w.name}</td><td className="px-4 py-3 mono">{w.damage}</td>
              {activeTab === "blaster" && <td className="px-4 py-3 mono whitespace-nowrap">{w.range ?? "—"}</td>}
              <td className="px-4 py-3 mono">{w.modificationSlots}</td><td className="px-4 py-3 mono whitespace-nowrap">{w.price === undefined ? "—" : `₢${w.price.toLocaleString()}`}</td>
              <td className="px-4 py-3"><div className="flex flex-wrap gap-1">{w.properties.length ? w.properties.map(p => <span key={p} className="ability-tag text-[10px]"><RuleTerm text={p} category="Weapon properties" /></span>) : "—"}</div></td>
            </tr>)}</tbody>
          </table>
        </div>
        <button type="button" onClick={() => {setSelectedWeapon("");setActiveTab("modifications");}} className="text-primary text-sm font-semibold underline">Browse Weapon Modifications</button>
      </>}
      {activeTab === "properties" && <div className="space-y-3">{weaponProperties.map(p => <div key={p.name} className="glass-card rounded-lg p-4 border border-border/50"><h2 className="font-bold text-violet-400 mb-1">{p.name}</h2><p className="text-sm text-muted-foreground leading-relaxed"><InlineRuleText text={p.description} /></p></div>)}</div>}
      {activeTab === "modifications" && <div className="space-y-6">
        <section className="glass-card rounded-xl border border-border/50 p-5 space-y-4">
          <h2 className="text-xl font-bold">Weapon Modification Rules</h2>
          {weaponModificationRules.map(r => <div key={r.title}><h3 className="font-semibold text-foreground">{r.title}</h3><p className="text-sm text-muted-foreground leading-relaxed mt-1"><InlineRuleText text={r.description} /></p></div>)}
        </section>
        <div className="grid sm:grid-cols-2 gap-3">
          <label className="text-sm text-muted-foreground">Filter by weapon<select value={selectedWeapon} onChange={e => setSelectedWeapon(e.target.value)} className="block w-full bg-card border border-border rounded-md px-3 py-2 mt-1 text-foreground"><option value="">All weapons</option>{weapons.map(w => <option key={w.id} value={w.id}>{w.name} ({w.modificationSlots} slots)</option>)}</select></label>
          <label className="text-sm text-muted-foreground">Search Modifications<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Name, effect or property" className="block w-full bg-card border border-border rounded-md px-3 py-2 mt-1 text-foreground" /></label>
        </div>
        <p className="text-xs text-muted-foreground">{matching.length} of {weaponModifications.length} Modifications. This is a reference filter, not a loadout builder; check the listed prerequisites and total slot cost.</p>
        {categories.map(category => {const list=matching.filter(m => m.category === category);return list.length ? <section key={category} className="space-y-3"><h2 className="text-xl font-bold">{category}</h2>{list.map(m => <article key={m.id} className="glass-card rounded-lg border border-border/50 p-4"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold text-foreground">{m.name}</h3><span className="mono text-sm text-cyan-400">{m.slots} {m.slots === 1 ? "Slot" : "Slots"} · ₢{m.cost.toLocaleString()}</span></div><p className="text-xs text-muted-foreground mt-1"><InlineRuleText text={m.compatibility} /></p><p className="text-sm text-foreground/90 leading-relaxed mt-2"><InlineRuleText text={m.description} /></p></article>)}</section>:null;})}
        {!matching.length && <p className="text-muted-foreground">No Modifications match these filters.</p>}
      </div>}
    </div>
  );
}
