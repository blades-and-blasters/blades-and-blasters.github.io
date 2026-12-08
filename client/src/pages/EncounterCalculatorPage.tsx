import { useState } from "react";
import { Link } from "wouter";
import EncounterGenerator from "@/components/EncounterGenerator";
import type { EnemyCounts } from "@/lib/encounterGenerator";
import { Crosshair, Minus, Plus, Copy, RotateCcw } from "lucide-react";
import { enemies, encounterDifficulties, encounterPointsForLevel, calculateEncounterBudget } from "@/lib/gameData";

const factions = Array.from(new Set(enemies.map(enemy => enemy.faction)));
const rated = enemies.filter(enemy => enemy.encounterPoints !== undefined);
const selectClass = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground";
const buttonClass = "rounded-md border border-border px-3 py-2 text-sm hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed";
const panelClass = "glass-card rounded-xl border border-border p-4 sm:p-5";
const format = (n: number) => n.toLocaleString();

export default function EncounterCalculatorPage() {
  const [levels, setLevels] = useState<number[]>([5, 5, 5, 5, 5]);
  const [mixed, setMixed] = useState(false);
  const [percent, setPercent] = useState(100);
  const [counts, setCounts] = useState<EnemyCounts>({});
  const [lockedIds, setLockedIds] = useState<string[]>([]);
  const [faction, setFaction] = useState("all");
  const [search, setSearch] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const contributionTotal = levels.reduce((sum, level) => sum + encounterPointsForLevel(level), 0);
  const standard = calculateEncounterBudget(levels);
  const budget = calculateEncounterBudget(levels, percent);
  const selected = rated.filter(enemy => (counts[enemy.id] ?? 0) > 0);
  const spent = selected.reduce((sum, enemy) => sum + (enemy.encounterPoints ?? 0) * counts[enemy.id], 0);
  const count = selected.reduce((sum, enemy) => sum + counts[enemy.id], 0);
  const difference = budget - spent;
  const difficulty = encounterDifficulties.find(d => d.percent === percent)!;
  const visible = enemies.filter(enemy => (faction === "all" || enemy.faction === faction) && enemy.name.toLowerCase().includes(search.trim().toLowerCase()));
  const summary = [
    `Encounter — ${difficulty.name} (${percent === 200 ? "200%+" : `${percent}%`})`,
    `Party: ${levels.length} PCs; levels ${levels.join(", ")}`,
    `Standard contributions: ${levels.map(level => format(encounterPointsForLevel(level))).join(" + ")} = ${format(contributionTotal)} EP (before rounding)`,
    `Budget: ${budget} EP | Spent: ${spent} EP | ${difference >= 0 ? "Remaining" : "Over budget"}: ${Math.abs(difference)} EP`,
    ...selected.map(enemy => `${counts[enemy.id]} × ${enemy.name} — ${(enemy.encounterPoints ?? 0) * counts[enemy.id]} EP`),
    "EP are provisional guidelines; terrain, resources and enemy coordination affect difficulty.",
  ].join("\n");

  function changeCount(id: string, delta: number) {
    setCounts(previous => ({ ...previous, [id]: Math.max(0, (previous[id] ?? 0) + delta) }));
    if ((counts[id] ?? 0) + delta <= 0) setLockedIds(previous => previous.filter(locked => locked !== id));
    setCopyStatus("");
  }
  function changeSize(size: number) {
    setLevels(previous => Array.from({ length: size }, (_, i) => previous[i] ?? previous[0] ?? 5));
    setCopyStatus("");
  }
  function changeLevel(index: number, level: number) {
    setLevels(previous => previous.map((old, i) => !mixed || i === index ? level : old));
    setCopyStatus("");
  }
  async function copyEncounter() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("Encounter copied.");
    } catch {
      setCopyStatus("Clipboard unavailable. Select and copy the roster text below.");
    }
  }
  const levelOptions = Array.from({ length: 18 }, (_, i) => <option key={i+1} value={i+1}>{i+1}</option>);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <header className="mb-6">
        <div className="text-xs uppercase tracking-wider font-semibold text-primary mb-2">Game Master · Encounter design</div>
        <h1 className="text-4xl font-bold text-foreground mb-2" style={{fontFamily:"Rajdhani, sans-serif"}}><Crosshair size={28} className="inline mr-2" />Encounter Calculator</h1>
        <p className="text-muted-foreground max-w-3xl">Build an encounter using Encounter Points (EP). Each character contributes EP based on their level. Add these contributions, apply the difficulty percentage and round down once, then select enemies from the bestiary.</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm"><Link href="/enemies" className="text-primary hover:underline">Enemy stat blocks</Link><Link href="/gm-guide" className="text-primary hover:underline">GM Guide</Link></div>
        <div className="section-divider mt-5" />
      </header>
      <div className="grid gap-4 lg:grid-cols-2 mb-6">
        <section className={panelClass} aria-label="Party settings">
          <h2 className="text-xl font-semibold mb-3">Party & difficulty</h2>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">Party size<select className={selectClass} value={levels.length} onChange={e => changeSize(Number(e.target.value))}>{Array.from({length:12},(_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}</select></label>
            <label className="text-sm">Difficulty<select className={selectClass} value={percent} onChange={e=>{setPercent(Number(e.target.value));setCopyStatus("");}}>{encounterDifficulties.map(d=><option key={d.percent} value={d.percent}>{d.name} — {d.percent}%{d.percent===200?"+":""}</option>)}</select></label>
          </div>
          <label className="flex items-center gap-2 text-sm my-3"><input type="checkbox" checked={mixed} onChange={e=>{setMixed(e.target.checked);if(!e.target.checked)setLevels(old=>old.map(()=>old[0]));setCopyStatus("");}}/> Mixed character levels</label>
          {mixed ? <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{levels.map((level,i)=><label key={i} className="text-xs">PC {i+1} level<select className={selectClass} value={level} onChange={e=>changeLevel(i,Number(e.target.value))}>{levelOptions}</select></label>)}</div> : <label className="text-sm">Party level<select className={selectClass} value={levels[0]} onChange={e=>changeLevel(0,Number(e.target.value))}>{levelOptions}</select></label>}
          <p className="text-xs text-muted-foreground mt-3">EP contributions: {levels.map(level => format(encounterPointsForLevel(level))).join(" + ")} = {format(contributionTotal)} EP before rounding. Standard budget: {format(standard)} EP. The difficulty multiplier is applied before rounding down.</p>
        </section>
        <section className={panelClass} aria-label="Encounter budget">
          <h2 className="text-xl font-semibold mb-3">Encounter budget</h2>
          <div className="grid grid-cols-3 gap-2" aria-live="polite">
            <div><div className="text-xs text-muted-foreground">Budget</div><div className="text-3xl font-bold mono">{format(budget)}</div></div>
            <div><div className="text-xs text-muted-foreground">Spent</div><div className="text-3xl font-bold mono">{format(spent)}</div></div>
            <div><div className="text-xs text-muted-foreground">{difference>=0?"Remaining":"Over budget"}</div><div className={`text-3xl font-bold mono ${difference<0?"text-red-400":"text-primary"}`}>{format(Math.abs(difference))}</div></div>
          </div>
          <div className="h-3 mt-4 rounded-full bg-muted overflow-hidden" role="progressbar" aria-label="Budget used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100,Math.round(spent/budget*100))}><div className={`h-full ${difference<0?"bg-red-500":"bg-primary"}`} style={{width:`${Math.min(100,spent/budget*100)}%`}} /></div>
          <p className="text-sm mt-3">{count} {count===1?"enemy":"enemies"} selected · {Math.round(spent/budget*100)}% of budget used.</p>
          <p className="text-xs text-muted-foreground mt-2">No enemy-count multipliers. You may underspend or exceed the budget; Overwhelming begins at 200%. Terrain, enemy synergy, party resources and preparation matter.</p>
          <p className="text-xs text-muted-foreground mt-2">Large formations of inexpensive enemies can be particularly dangerous. Three consecutive Standard encounters without opportunities for recovery constitute a dangerous operation; four carry a substantial risk of character death.</p>
        </section>
      </div>
      <EncounterGenerator budget={budget} counts={counts} lockedIds={lockedIds} onApply={(roster, generatedFaction) => {
        setCounts(roster); setFaction(generatedFaction); setSearch(""); setCopyStatus("");
      }} />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start">
        <section className={panelClass} aria-label="Available enemies">
          <h2 className="text-xl font-semibold mb-3">Enemy catalogue</h2>
          <div className="grid sm:grid-cols-2 gap-3 mb-4"><label className="text-sm">Faction<select className={selectClass} value={faction} onChange={e=>setFaction(e.target.value)}><option value="all">All factions</option>{factions.map(f=><option key={f} value={f}>{f}</option>)}</select></label><label className="text-sm">Search enemies<input className={selectClass} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Enemy name" /></label></div>
          <p className="text-xs text-muted-foreground mb-2">Unrated enemies are listed for reference but cannot be added to the EP total.</p>
          {visible.length===0 && <p className="text-sm text-muted-foreground py-4">No matching enemies.</p>}
          {visible.map(enemy => <div key={enemy.id} className="flex items-center gap-3 py-3 border-t border-border">
            <div className="min-w-0 flex-1"><div className="font-medium text-sm">{enemy.name}</div><div className="text-xs text-muted-foreground">{enemy.faction} · {enemy.encounterPoints===undefined?"Unrated":`${enemy.encounterPoints} EP`}</div></div>
            {enemy.encounterPoints!==undefined && <div className="flex items-center gap-2"><button type="button" className={buttonClass} disabled={!(counts[enemy.id]>0)} onClick={()=>changeCount(enemy.id,-1)} aria-label={`Remove ${enemy.name}`}><Minus size={14}/></button><span className="mono text-sm min-w-[2ch] text-center">{counts[enemy.id]??0}</span><button type="button" className={buttonClass} onClick={()=>changeCount(enemy.id,1)} aria-label={`Add ${enemy.name}`}><Plus size={14}/></button></div>}
          </div>)}
        </section>
        <section className={`${panelClass} xl:sticky xl:top-4`} aria-label="Selected encounter">
          <h2 className="text-xl font-semibold mb-3">Selected encounter</h2>
          {selected.length===0 && <p className="text-sm text-muted-foreground mb-4">Add enemies from the catalogue or generate an encounter to begin.</p>}
          {selected.map(enemy => <div key={enemy.id} className="flex items-center justify-between gap-2 border-t border-border py-3 text-sm"><div className="min-w-0"><span className="font-medium">{counts[enemy.id]} × {enemy.name}</span><p className="text-xs text-muted-foreground">{enemy.encounterPoints} EP each</p><label className="flex items-center gap-1 text-xs text-muted-foreground mt-1"><input type="checkbox" checked={lockedIds.includes(enemy.id)} onChange={e => setLockedIds(previous => e.target.checked ? [...previous, enemy.id] : previous.filter(id => id !== enemy.id))} aria-label={`Lock ${enemy.name} quantity for generation`}/> Lock for generation</label></div><div className="flex items-center gap-2 shrink-0"><span className="mono">{format((enemy.encounterPoints??0)*counts[enemy.id])} EP</span><button type="button" className={buttonClass} onClick={()=>changeCount(enemy.id,-1)} aria-label={`Remove one ${enemy.name}`}><Minus size={14}/></button></div></div>)}
          <div className="flex justify-between font-semibold border-t border-border py-3"><span>Total</span><span className="mono">{format(spent)} EP</span></div>
          <div className="flex flex-wrap gap-2"><button type="button" className={buttonClass} onClick={()=>{setCounts({});setLockedIds([]);setCopyStatus("");}} disabled={selected.length===0}><RotateCcw size={14} className="inline mr-1"/>Reset roster</button><button type="button" className="rounded-md bg-primary text-primary-foreground px-3 py-2 text-sm font-semibold disabled:opacity-40" onClick={copyEncounter} disabled={selected.length===0}><Copy size={14} className="inline mr-1"/>Copy encounter</button></div>
          <p className="text-xs text-muted-foreground mt-2" role="status">{copyStatus}</p>
          {copyStatus.startsWith("Clipboard unavailable") && <textarea readOnly aria-label="Encounter text" value={summary} onFocus={e=>e.currentTarget.select()} className={`${selectClass} mt-2 min-h-40`} />}
          <p className="text-xs text-muted-foreground mt-4">The roster is temporary and resets when you leave this page. Copy it to keep it in your GM notes.</p>
        </section>
      </div>
    </div>
  );
}
