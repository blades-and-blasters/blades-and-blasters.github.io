import { InlineRuleText } from "@/components/InlineRuleText";
import { useState } from "react";
import { Link } from "wouter";
import { Wrench, Copy, RotateCcw, Plus, Minus } from "lucide-react";
import { shipWeaponMounts, shipModules } from "@/lib/gameData";
import type { ShipWeaponMount } from "@/lib/gameData";
import { calculateConfiguration, catalogs, filterUpgrades, kinds, newConfiguration, isOffensiveWeapon, includedChoices } from "@/lib/equipmentConfiguration";
import type { Configuration, EquipmentKind } from "@/lib/equipmentConfiguration";

const panel = "glass-card rounded-xl border border-border p-4 sm:p-5";
const button = "rounded-md border border-border px-3 py-2 text-sm hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed";
const select = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground";
const money = (n: number | undefined) => n === undefined ? "Unpriced" : `${n.toLocaleString()} cr`;
function Mount({ value, onChange, label }: {value?: ShipWeaponMount; onChange: (v: ShipWeaponMount)=>void; label: string}) {
  return <label className="text-xs text-muted-foreground block">{label}<select className={select} value={value ?? "frontal"} onChange={e=>onChange(e.target.value as ShipWeaponMount)}>{shipWeaponMounts.map(m=><option key={m.id} value={m.id}>{m.name}{m.extraSlots ? ` (+${m.extraSlots} slot)` : ""}</option>)}</select></label>;
}
export default function EquipmentConfigurationPage() {
  const [config, setConfig] = useState<Configuration>(() => newConfiguration("weapon"));
  const [search, setSearch] = useState("");
  const [compatibleOnly, setCompatibleOnly] = useState(true);
  const [category, setCategory] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const result = calculateConfiguration(config);
  const kind = kinds.find(k => k.id === config.kind)!;
  function update(next: Configuration) { setConfig(next); setCopyStatus(""); }
  function clearFilters() { setSearch(""); setCategory(""); setCompatibleOnly(true); }
  function changeKind(id: EquipmentKind) { update(newConfiguration(id)); clearFilters(); }
  function reset() { update(newConfiguration(config.kind, config.baseId)); clearFilters(); }
  function add(id: string): Configuration { return {...config, additions:[...config.additions, {id, ...(config.kind === "ship" && isOffensiveWeapon(id) ? {mount: "frontal" as const} : {})}]}; }
  function remove(index: number) { update({...config, additions:config.additions.filter((_,i)=>i!==index)}); }
  function setMount(index: number, mount: ShipWeaponMount, included: boolean) {
    const key = included ? "included" : "additions";
    update({...config, [key]:config[key].map((r,i)=>i===index?{...r,mount}:r)});
  }
  async function copy() { try { await navigator.clipboard.writeText(result.summary); setCopyStatus("Configuration copied."); } catch { setCopyStatus("Clipboard unavailable. Select and copy the text below."); } }
  const pool = filterUpgrades(config, compatibleOnly);
  const categories = [...new Set(pool.flatMap(m => "category" in m ? [m.category] : []))];
  const activeCategory = categories.includes(category) ? category : "";
  const available = filterUpgrades(config, compatibleOnly, activeCategory, search);
  return <div className="p-6 lg:p-8 max-w-6xl mx-auto">
    <header className="mb-6">
      <div className="text-xs uppercase tracking-wider font-semibold text-primary mb-2">Equipment · Loadout planning</div>
      <h1 className="text-4xl font-bold text-foreground mb-2 font-[Rajdhani]"><Wrench size={28} className="inline mr-2"/>Configuration Calculator</h1>
      <p className="text-muted-foreground max-w-3xl">Configure a weapon, suit of armor, speeder or starship. Check capacity, compatibility, costs and resulting statistics, then copy the configuration to your sheet. Nothing is saved to an account.</p>
      <div className="section-divider mt-5"/>
    </header>
    <div className="flex flex-wrap gap-2 mb-5" aria-label="Equipment type">{kinds.map(k=><button key={k.id} type="button" aria-pressed={config.kind===k.id} className={`${button} ${config.kind===k.id?"border-primary bg-primary/15 text-primary":""}`} onClick={()=>changeKind(k.id)}>{k.name}</button>)}</div>
    <div className="grid gap-4 lg:grid-cols-2 mb-5">
      <section className={panel}>
        <h2 className="text-xl font-semibold mb-3">Base equipment</h2>
        <label className="text-sm">Select base<select className={select} value={config.baseId} onChange={e=>{update(newConfiguration(config.kind,e.target.value));clearFilters();}}>{catalogs[config.kind].map(b=><option key={b.id} value={b.id}>{b.name} — {money("cost" in b?b.cost:b.price)}</option>)}</select></label>
        <label className="flex items-center gap-2 text-sm my-3"><input type="checkbox" checked={config.owned} onChange={e=>update({...config,owned:e.target.checked})}/> I already own the base equipment</label>
        {config.kind==="ship" && <div className="space-y-3 border-t border-border pt-3"><p className="text-sm font-medium">Included equipment</p><p className="text-xs text-muted-foreground">Light Turbolaser Battery · 1d4 · 25nmi · DEX-based</p><Mount label="Free battery mounting" value={config.freeMount} onChange={freeMount=>update({...config,freeMount})}/>{includedChoices(config.baseId).map((ids,i)=><div key={i} className="space-y-2"><label className="text-sm">Included module {i+1}<select className={select} value={config.included[i].id} onChange={e=>update({...config,included:config.included.map((s,j)=>i===j?{id:e.target.value,mount:"frontal"}:s)})}>{ids.map(id=><option key={id} value={id}>{shipModules.find(m=>m.id===id)!.name}</option>)}</select></label>{isOffensiveWeapon(config.included[i].id)&&<Mount label="Included weapon mounting" value={config.included[i].mount} onChange={m=>setMount(i,m,true)}/>}</div>)}</div>}
        <div className="flex gap-3 items-center mt-4"><button className={button} onClick={reset}><RotateCcw size={14} className="inline mr-1"/>Reset</button><Link href={kind.href} className="text-primary text-sm hover:underline">View {kind.name.toLowerCase()} rules</Link></div>
      </section>
      <section className={panel} aria-live="polite">
        <h2 className="text-xl font-semibold mb-3">Configuration cost</h2>
        <div className="grid grid-cols-2 gap-3 text-sm">{[["Base equipment",money(result.basePrice)],["Added parts",money(result.parts)],["Installation",money(result.installation)],["Total configured cost",money(result.total)]].map(([label,value])=><div key={label}><p className="text-muted-foreground text-xs">{label}</p><p className="font-semibold mono">{value}</p></div>)}</div>
        <div className="mt-4 border-t border-border pt-3"><p className="text-xs text-muted-foreground">{config.owned?"Upgrade cost":"Total purchase cost"}</p><p className="text-3xl font-bold text-primary mono">{money(result.due)}</p></div>
        <div className="mt-4 text-sm font-medium">Slots: {result.used} / {result.capacity} · {Math.max(0,result.capacity-result.used)} remaining</div>
        <div className="h-3 mt-2 rounded-full bg-muted overflow-hidden"><div className={`h-full ${result.used>result.capacity?"bg-red-500":"bg-primary"}`} style={{width:`${Math.min(100,result.used/result.capacity*100)}%`}}/></div>
        {result.errors.length>0&&<div role="alert" className="mt-3 text-sm text-red-400 space-y-1">{result.errors.map(e=><p key={e}>{e}</p>)}</div>}
      </section>
    </div>
    <div className="grid gap-4 lg:grid-cols-2 items-start">
      <section className={panel}>
        <h2 className="text-xl font-semibold mb-2">{config.kind==="weapon"||config.kind==="armor"?"Modifications":"Modules"}</h2>
        <p className="text-xs text-muted-foreground mb-3">Additions that violate capacity or compatibility are disabled. Remove dependent upgrades first, or resolve any warnings in the configuration.</p>
        <label className="flex items-center gap-2 text-sm mb-3"><input type="checkbox" checked={compatibleOnly} onChange={e=>{setCompatibleOnly(e.target.checked);setCategory("");}}/> Compatible with selected base only</label>
        {categories.length>0&&<label className="block text-sm mb-3">Modification category<select className={select} value={activeCategory} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></label>}
        <input aria-label="Search modifications and modules" className={select} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search upgrades or effects…"/>
        <p className="text-xs text-muted-foreground mt-2" aria-live="polite">Showing {available.length} of {pool.length} {compatibleOnly?"base-compatible ":""}options. Prerequisites and remaining slots are checked when adding.</p>
        <div className="space-y-2 mt-3">{available.map(m=>{
          const candidate=calculateConfiguration(add(m.id));
          const disabled=candidate.errors.length>0;
          const installed=config.additions.filter(s=>s.id===m.id).length;
          return <div className="border border-border/60 rounded-lg p-3" key={m.id}><div className="flex justify-between gap-2 items-start"><div><h3 className="font-semibold text-sm">{m.name}{installed>0?` ×${installed}`:""}</h3><p className="text-xs text-muted-foreground">{m.slots} slot{m.slots===1?"":"s"} · {money(m.cost)}{"compatibility" in m?` · ${m.compatibility}`:""}</p></div><button className={button} disabled={disabled} aria-label={`Add ${m.name}`} title={candidate.errors.join(" ")} onClick={()=>update(add(m.id))}><Plus size={16}/></button></div><p className="text-sm text-muted-foreground mt-2"><InlineRuleText text={m.description} /></p>{disabled&&<p className="text-xs text-muted-foreground mt-2">{candidate.errors[0]}</p>}</div>;
        })}{available.length===0&&<p className="text-sm text-muted-foreground">No matching upgrades. Change the filters or uncheck the compatibility filter to see the full catalogue.</p>}</div>
      </section>
      <div className="space-y-4 min-w-0">
        <section className={panel}>
          <h2 className="text-xl font-semibold mb-3">Resulting statistics</h2>
          <dl className="space-y-2 text-sm">{result.stats.map(([label,value])=><div className="flex justify-between gap-3 border-b border-border/40 pb-2" key={label}><dt className="text-muted-foreground">{label}</dt><dd className="font-medium text-right break-words">{value}</dd></div>)}</dl>
          {result.notes.map(n=><p key={n} className="text-xs text-muted-foreground mt-3"><InlineRuleText text={n} /></p>)}
        </section>
        <section className={panel}>
          <h2 className="text-xl font-semibold mb-3">Installed effects</h2>
          {[...result.included,...result.rows].map(r=><div className="border-b border-border/50 py-3 space-y-2" key={`${r.included?"included":"added"}-${r.index}`}><div className="flex justify-between items-center gap-2"><h3 className="font-semibold text-sm">{r.mod.name}{r.included?" (included)":""}</h3>{!r.included&&<button className={button} aria-label={`Remove ${r.mod.name}`} onClick={()=>remove(r.index)}><Minus size={14}/></button>}</div><p className="text-sm text-muted-foreground"><InlineRuleText text={r.mod.description} /></p>{config.kind==="ship"&&isOffensiveWeapon(r.mod.id)&&!r.included&&<Mount label="Mounting" value={r.selection.mount} onChange={m=>setMount(r.index,m,false)}/>}</div>)}
          {result.included.length+result.rows.length===0&&<p className="text-sm text-muted-foreground">No upgrades installed.</p>}
        </section>
        <section className={panel}><h2 className="text-xl font-semibold mb-3">Copy configuration</h2><button className={button} onClick={copy} disabled={result.errors.length>0}><Copy size={14} className="inline mr-1"/>Copy to clipboard</button><p className="text-xs text-muted-foreground mt-2" role="status">{result.errors.length?"Resolve configuration warnings before copying.":copyStatus}</p><textarea aria-label="Configuration summary" readOnly value={result.summary} rows={12} className={`${select} mt-3 resize-y mono`}/></section>
      </div>
    </div>
  </div>;
}
