import { speeders, speederModules, speederRules, speederTravel } from "@/lib/gameData";
import { Link } from "wouter";
import { InlineRuleText } from "@/components/InlineRuleText";
export default function SpeedersPage() {
  return <div className="p-6 lg:p-8 max-w-5xl space-y-8">
    <header>
      <h1 className="text-4xl font-bold text-foreground mb-2" style={{fontFamily:"Rajdhani, sans-serif"}}>Speeders</h1>
      <p className="text-muted-foreground max-w-2xl">Customizable ground transportation for exploration, pursuit, cargo and extraction. Speeders supplement character abilities rather than replace them with mounted weapons.</p>
      <div className="section-divider mt-5" />
    </header>
    <section className="space-y-3">
      <h2 className="text-xl font-bold">Chassis</h2>
      <div className="grid sm:grid-cols-2 gap-3">{speeders.map(s => <article key={s.id} className="glass-card rounded-lg border border-border/50 p-4 space-y-3">
        <div className="flex flex-wrap justify-between gap-2"><h3 className="text-lg font-bold">{s.name}</h3><span className="mono text-primary">₢{s.cost.toLocaleString()}</span></div>
        <dl className="grid grid-cols-3 gap-3 text-sm">{[["HP",s.hp],["AC",s.ac],["Movement",`${s.movement}ft`],["Occupants",s.occupants],["Module Slots",s.moduleSlots]].map(([label,value]) => <div key={label}><dt className="text-xs text-muted-foreground">{label}</dt><dd className="font-semibold mono mt-1">{value}</dd></div>)}</dl>
      </article>)}</div>
      <div className="glass-card rounded-lg p-4 border border-border/50"><h3 className="font-semibold mb-2">Standard travel speed (all chassis)</h3><div className="grid grid-cols-2 gap-3 text-sm"><div><span className="text-muted-foreground">Rough terrain</span><div className="mono font-bold text-lg">{speederTravel.roughTerrain} mph</div></div><div><span className="text-muted-foreground">Roads</span><div className="mono font-bold text-lg">{speederTravel.roads} mph</div></div></div></div>
    </section>
    <section className="space-y-3"><h2 className="text-xl font-bold">Vehicle Modules</h2><p className="text-sm text-muted-foreground">Each Module occupies the listed number of slots. Repeatable Modules stack.</p>
      {speederModules.map(m => <article key={m.id} className="glass-card rounded-lg border border-border/50 p-4"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold">{m.name}</h3><span className="mono text-sm text-primary">{m.slots} {m.slots === 1 ? "Slot" : "Slots"} · ₢{m.cost.toLocaleString()}</span></div><p className="text-sm text-muted-foreground leading-relaxed mt-2"><InlineRuleText text={m.description}/></p><p className="text-xs text-muted-foreground mt-2">{m.repeatable ? "Repeatable" : "One per vehicle"}</p></article>)}
    </section>
    <section className="space-y-3"><h2 className="text-xl font-bold">Operating Rules</h2>{speederRules.map(r => <article key={r.title} className="glass-card rounded-lg border border-border/50 p-4"><h3 className="font-bold mb-1">{r.title}</h3><p className="text-sm text-muted-foreground leading-relaxed"><InlineRuleText text={r.description}/></p></article>)}<div className="flex flex-wrap gap-4 text-sm"><Link href="/rules" className="text-primary underline">Core rules</Link><Link href="/ships" className="text-primary underline">Starships</Link><Link href="/items" className="text-primary underline">Equipment</Link></div></section>
  </div>;
}
