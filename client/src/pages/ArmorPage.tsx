// Armor reference — armor tiers and modular customization.
import { useEffect, useState } from "react";
import { Link, useSearch } from "wouter";
import { Shield, AlertTriangle, Wrench } from "lucide-react";
import { armors, armorModifications, armorModificationRules, isArmorModificationCompatible, type ArmorWeight } from "@/lib/gameData";
import { cn } from "@/lib/utils";
import { InlineRuleText } from "@/components/InlineRuleText";
const weights: ArmorWeight[] = ["Light", "Medium", "Heavy"];
const colors: Record<ArmorWeight, { badge: string; border: string; text: string }> = {
  Light: { badge: "text-green-400 border-green-400/40 bg-green-400/10", border: "border-l-green-400", text: "text-green-400" },
  Medium: { badge: "text-amber-400 border-amber-400/40 bg-amber-400/10", border: "border-l-amber-400", text: "text-amber-400" },
  Heavy: { badge: "text-red-400 border-red-400/40 bg-red-400/10", border: "border-l-red-400", text: "text-red-400" },
};
const descriptions: Record<ArmorWeight, string> = {
  Light: "Light armor offers mobility and stealth at the cost of protection. Adds the wearer's full Dexterity modifier to AC.",
  Medium: "Medium armor balances protection and mobility. Adds the wearer's Dexterity modifier to AC, up to a maximum of +2.",
  Heavy: "Heavy armor provides maximum protection but restricts movement and imposes Disadvantage on Stealth checks.",
};
const categories = Array.from(new Set(armorModifications.map(m => m.category)));
export default function ArmorPage() {
  const urlSearch=useSearch();
  const params=new URLSearchParams(urlSearch);
  const requestedArmor=armors.find(a=>a.id===params.get("armor"));
  const requestedMod=armorModifications.find(m=>m.id===params.get("mod"));
  const [tab, setTab] = useState<"armor" | "modifications">(requestedMod?"modifications":"armor");
  const [selectedArmor, setSelectedArmor] = useState("");
  const [query, setQuery] = useState(requestedMod?.name??"");
  const [catalogueQuery,setCatalogueQuery]=useState(requestedArmor?.name??"");
  const [weightFilter,setWeightFilter]=useState(requestedArmor?.weight??"");
  useEffect(()=>{if(requestedArmor){setTab("armor");setCatalogueQuery(requestedArmor.name);setWeightFilter(requestedArmor.weight);}if(requestedMod){setTab("modifications");setSelectedArmor("");setQuery(requestedMod.name);}},[requestedArmor,requestedMod]);
  const [sort,setSort]=useState("source");
  const visibleArmor=armors.filter(a=>(!weightFilter||a.weight===weightFilter)&&`${a.name} ${a.weight} ${a.ac} ${a.notes??""}`.toLowerCase().includes(catalogueQuery.trim().toLowerCase()));
  if(sort!=="source")visibleArmor.sort((a,b)=>sort==="name"?a.name.localeCompare(b.name):(a.price??Infinity)-(b.price??Infinity));
  const armor = armors.find(a => a.id === selectedArmor);
  const matching = armorModifications.filter(m => (!armor || isArmorModificationCompatible(armor, m)) && `${m.name} ${m.description} ${m.compatibility} ${m.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  function browse(id = "") { setSelectedArmor(id); setQuery(""); setTab("modifications"); }
  return <div className="p-6 lg:p-8 max-w-5xl">
    <header className="mb-8">
      <span className="ability-tag text-orange-400 border-orange-400/40 bg-orange-400/10">Armor</span>
      <h1 className="text-4xl font-bold text-foreground mb-2 mt-2" style={{ fontFamily: "Rajdhani, sans-serif" }}>Armor</h1>
      <p className="text-muted-foreground max-w-2xl">Armor available to all characters, organized by weight class. Armor proficiency is determined by your class. Customize your armor with specialized Modifications.</p>
      <div className="section-divider mt-5" />
    </header>
    <div className="flex gap-2 flex-wrap mb-6" aria-label="Armor reference sections">
      {([{id:"armor", label:"Armor", icon:<Shield size={15}/>}, {id:"modifications", label:"Modifications", icon:<Wrench size={15}/>} ] as const).map(t => <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className={cn("flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border", tab === t.id ? "text-orange-400 border-orange-400/40 bg-orange-400/10" : "text-muted-foreground border-border hover:text-foreground")}>{t.icon}{t.label}</button>)}
    </div>
    {tab === "armor" ? <>
      <h2 className="text-xl font-bold text-foreground mb-4">All Armor</h2><div className="bb-panel grid sm:grid-cols-3 gap-3 mb-4"><label className="text-sm">Search armor<input className="bb-input block w-full mt-1" type="search" value={catalogueQuery} onChange={e=>setCatalogueQuery(e.target.value)} placeholder="Name, AC or notes"/></label><label className="text-sm">Weight<select className="bb-input block w-full mt-1" value={weightFilter} onChange={e=>setWeightFilter(e.target.value)}><option value="">All weights</option>{weights.map(w=><option key={w}>{w}</option>)}</select></label><label className="text-sm">Sort<select className="bb-input block w-full mt-1" value={sort} onChange={e=>setSort(e.target.value)}><option value="source">Original order</option><option value="name">Name</option><option value="price">Price: low to high</option></select></label><p className="text-sm text-muted-foreground">{visibleArmor.length} of {armors.length} armor entries</p><Link className="text-primary text-sm hover:underline" href="/configuration-calculator?mode=compare">Compare armor →</Link></div>
      <div className="glass-card rounded-xl overflow-x-auto border border-border/50 mb-8">
        <table className="w-full text-sm text-left">
          <thead className="bg-card/50 text-xs text-muted-foreground uppercase tracking-wider"><tr>{["Name", "Weight", "AC", "Slots", "Stealth", "Price"].map(h => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
          <tbody>{visibleArmor.map(a => <tr key={a.id} className="border-t border-border/30 hover:bg-card/50">
            <td className="px-4 py-3 font-bold whitespace-nowrap">{a.name}</td>
            <td className="px-4 py-3"><span className={cn("ability-tag",colors[a.weight].badge)}>{a.weight}</span></td>
            <td className="px-4 py-3 mono whitespace-nowrap">{a.ac}</td>
            <td className="px-4 py-3 mono">{a.modificationSlots}</td>
            <td className="px-4 py-3">{a.stealthDisadvantage ? <span className="flex items-center gap-1 text-xs text-amber-400"><AlertTriangle size={12}/> <InlineRuleText text="Disadvantage" /></span> : "—"}</td>
            <td className="px-4 py-3 mono whitespace-nowrap">{a.price === undefined ? "—" : `₢${a.price.toLocaleString()}`}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <button type="button" onClick={() => browse()} className="text-primary text-sm font-semibold underline mb-8">Browse Armor Modifications</button>
      <div className="space-y-8">{weights.filter(weight=>!weightFilter||weightFilter===weight).map(weight => <section key={weight}>
        <div className={cn("flex items-center gap-3 mb-4", colors[weight].text)}><Shield size={18}/><h2 className="text-xl font-bold">{weight} Armor</h2></div>
        <p className="text-sm text-muted-foreground mb-4 max-w-2xl"><InlineRuleText text={descriptions[weight]} /></p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">{visibleArmor.filter(a => a.weight === weight).map(a => <article key={a.id} className={cn("glass-card rounded-lg p-4 border-l-4",colors[weight].border)}>
          <div className="flex items-start justify-between gap-2 mb-2"><h3 className="font-bold text-foreground text-sm">{a.name}</h3><span className="mono text-sm shrink-0">{a.ac}</span></div>
          <div className="flex flex-wrap gap-2 mb-2"><span className={cn("ability-tag text-[10px]",colors[weight].badge)}>{weight}</span>{a.stealthDisadvantage && <span className="ability-tag text-[10px] text-amber-400 border-amber-400/40 bg-amber-400/10"><InlineRuleText text="Stealth Disadvantage" /></span>}</div>
          <p className="text-sm text-foreground/90 mono">{a.modificationSlots} Modification Slots</p>
          {a.price !== undefined && <p className="text-xs text-muted-foreground mt-2 mono">Price: ₢{a.price.toLocaleString()}</p>}
          {a.notes && <p className="text-xs text-muted-foreground mt-2"><InlineRuleText text={a.notes} /></p>}
          <button type="button" onClick={() => browse(a.id)} className="text-primary text-xs underline mt-3">Compatible Modifications</button>
        </article>)}</div>
      </section>)}</div>
    </> : <div className="space-y-6">
      <section className="glass-card rounded-xl border border-border/50 p-5 space-y-4">
        <h2 className="text-xl font-bold">Armor Modification Rules</h2>
        {armorModificationRules.map(r => <div key={r.title}><h3 className="font-semibold">{r.title}</h3><p className="text-sm text-muted-foreground leading-relaxed mt-1"><InlineRuleText text={r.description} /></p></div>)}
      </section>
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="text-sm text-muted-foreground">Filter by armor<select value={selectedArmor} onChange={e => setSelectedArmor(e.target.value)} className="block w-full bg-card border border-border rounded-md px-3 py-2 mt-1 text-foreground"><option value="">All armor</option>{armors.map(a => <option key={a.id} value={a.id}>{a.name} ({a.modificationSlots} slots)</option>)}</select></label>
        <label className="text-sm text-muted-foreground">Search Modifications<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Name or effect" className="block w-full bg-card border border-border rounded-md px-3 py-2 mt-1 text-foreground"/></label>
      </div>
      <p className="text-xs text-muted-foreground">{matching.length} of {armorModifications.length} Modifications. This is a reference filter, not a loadout builder; check your total installed slot cost.</p>
      {categories.map(category => { const list=matching.filter(m=>m.category===category); return list.length ? <section key={category} className="space-y-3"><h2 className="text-xl font-bold">{category}</h2>{list.map(m => <article key={m.id} className="glass-card rounded-lg border border-border/50 p-4"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold text-foreground">{m.name}</h3><span className="mono text-sm text-orange-400">{m.slots} {m.slots===1?"Slot":"Slots"} · ₢{m.cost.toLocaleString()}</span></div><p className="text-xs text-muted-foreground mt-1"><InlineRuleText text={m.compatibility} /></p><p className="text-sm text-foreground/90 leading-relaxed mt-2"><InlineRuleText text={m.description} /></p></article>)}</section> : null; })}
      {!matching.length && <p className="text-muted-foreground">No Modifications match these filters.</p>}
    </div>}
  </div>;
}
