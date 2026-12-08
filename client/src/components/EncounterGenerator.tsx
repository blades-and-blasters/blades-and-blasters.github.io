import { useState } from "react";
import { Shuffle } from "lucide-react";
import {
  availableEncounterStyles, encounterTolerance, generateEncounter, generatorFactions, ratedEnemies,
  type BossPreference, type EncounterStyle, type EnemyCounts, type GenerationResult,
} from "@/lib/encounterGenerator";

const field = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground";
const primary = "rounded-md bg-primary text-primary-foreground px-3 py-2 text-sm font-semibold disabled:opacity-40";
const styleDescriptions: Record<EncounterStyle, string> = {
  Horde: "More inexpensive troops.", Mixed: "Regular troops and complementary specialists.",
  Elite: "Fewer, more powerful enemies.", "Command Group": "Prefer a commander with supporting troops, where feasible.",
};
interface Props {
  budget: number;
  counts: EnemyCounts;
  lockedIds: readonly string[];
  onApply: (counts: EnemyCounts, faction: string) => void;
}

export default function EncounterGenerator({ budget, counts, lockedIds, onApply }: Props) {
  const [faction, setFaction] = useState(generatorFactions[0] ?? "");
  const [style, setStyle] = useState<EncounterStyle>("Mixed");
  const [bosses, setBosses] = useState<BossPreference>("automatic");
  const [limit, setLimit] = useState("");
  const [feedback, setFeedback] = useState<{ key: string; result: GenerationResult }>();
  const locked = Object.fromEntries(lockedIds.filter(id => (counts[id] ?? 0) > 0).map(id => [id, counts[id]]));
  const { minEP, maxEP } = encounterTolerance(budget);
  const rosterKey = (roster: EnemyCounts) => JSON.stringify([budget, faction, style, bosses, limit,
    Object.entries(locked).sort(), Object.entries(roster).filter(([, n]) => n > 0).sort()]);
  const key = rosterKey(counts);
  const result = feedback?.key === key ? feedback.result : undefined;
  const pool = ratedEnemies.filter(e => e.faction === faction);
  const hasBoss = pool.some(e => e.traits.includes("Boss"));
  const hasNonBoss = pool.some(e => !e.traits.includes("Boss"));
  const maxEnemies = limit === "" ? undefined : Number(limit);
  const validLimit = maxEnemies === undefined || (Number.isSafeInteger(maxEnemies) && maxEnemies > 0);
  function apply(roster: EnemyCounts, generated: GenerationResult) {
    setFeedback({ key: rosterKey(roster), result: generated });
    onApply(roster, faction);
  }
  function generate() {
    const generated = generateEncounter({ budget, faction, style, bosses, maxEnemies, locked });
    if (generated.status === "success") apply(generated.roster.counts, generated);
    else setFeedback({ key, result: generated });
  }
  const deviation = (n: number) => `${n > 0 ? "+" : ""}${n.toFixed(1)}%`;
  return (
    <section className="glass-card rounded-xl border border-border p-4 sm:p-5 mb-6" aria-label="Auto-generate encounter">
      <h2 className="text-xl font-semibold mb-2"><Shuffle size={18} className="inline mr-2"/>Auto-generate encounter</h2>
      <p className="text-sm text-muted-foreground mb-3">Uses the party's current EP budget. Generates a new roster within ±10% when possible. Lock individual enemy types in the selected roster to keep their exact quantities; all other selections are replaced.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm">Faction<select className={field} value={faction} onChange={e => { setFaction(e.target.value); if (!availableEncounterStyles(e.target.value).includes(style)) setStyle("Mixed"); setBosses("automatic"); setFeedback(undefined); }}>{generatorFactions.map(f => <option key={f}>{f}</option>)}</select></label>
        <label className="text-sm">Composition<select className={field} value={style} onChange={e => {setStyle(e.target.value as EncounterStyle); setFeedback(undefined);}}>{availableEncounterStyles(faction).map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="text-sm">Boss enemies<select className={field} value={bosses} onChange={e => {setBosses(e.target.value as BossPreference); setFeedback(undefined);}}><option value="automatic">Automatic</option><option value="exclude" disabled={!hasNonBoss}>Exclude</option><option value="require" disabled={!hasBoss}>Require at least one</option></select></label>
        <label className="text-sm">Maximum enemies<input type="number" min={1} step={1} className={field} placeholder="Automatic" value={limit} onChange={e => {setLimit(e.target.value); setFeedback(undefined);}} aria-invalid={!validLimit}/></label>
      </div>
      <p className="text-xs text-muted-foreground mt-2">{faction === "Beasts" ? "Beasts prefer a single species, even in Mixed mode. Different species are generated only when a pure roster cannot meet the EP range and constraints. Command Group is unavailable." : faction === "Criminals" ? "Criminals prefer mixed crews of complementary troublemakers. Horde leans on Gangsters; Mixed and Elite favor Dirty Fighter setups, and Command Group is unavailable." : faction === "Security Forces" ? `${styleDescriptions[style]} Security Forces favor defensive formations with mobile support; excessive turret stacking is discouraged. Review terrain and Overwatch.` : `${styleDescriptions[style]} Composition and doctrine are preferences, not additional EP rules.`}</p>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button type="button" className={primary} onClick={generate} disabled={!validLimit || !faction || budget < 1}><Shuffle size={14} className="inline mr-1"/>{result?.status === "success" ? "Regenerate encounter" : "Generate encounter"}</button>
        <span className="text-sm">Target: <strong className="mono">{budget} EP</strong> · Range: <strong className="mono">{minEP}–{maxEP} EP</strong></span>
        <span className="text-xs text-muted-foreground">{Object.keys(locked).length} locked enemy {Object.keys(locked).length === 1 ? "type" : "types"}</span>
      </div>
      <div aria-live="polite" className="text-sm mt-3">
        {!validLimit && <p>Enter a positive whole number or leave the maximum blank.</p>}
        {result?.status === "impossible" && <p className="text-amber-400">{result.reason} The existing roster has not changed.</p>}
        {result?.status === "success" && <p className="text-primary">Generated {result.roster.count} enemies · {result.roster.spent} EP ({deviation(result.roster.deviation)}). Within the requested range.</p>}
        {result?.status === "outside-range" && <div className="rounded-md border border-border p-3">
          <p className="text-amber-400 font-medium">No roster fits the EP range under these settings.</p>
          <p className="mt-1">Closest feasible alternative: {result.roster.spent} EP ({deviation(result.roster.deviation)}), {result.roster.count} enemies.</p>
          <ul className="my-2 space-y-1">{ratedEnemies.filter(e => result.roster.counts[e.id]).map(e => <li key={e.id}>{result.roster.counts[e.id]} × {e.name}</li>)}</ul>
          <button type="button" className={primary} onClick={() => { onApply(result.roster.counts, faction); setFeedback(undefined); }}>Use this roster anyway</button>
          <p className="text-xs text-muted-foreground mt-2">The roster remains unchanged until you accept.</p>
        </div>}
        {result && result.status !== "impossible" && result.roster.notes.map(note => <p key={note} className="text-xs text-muted-foreground mt-1">{note}</p>)}
      </div>
      <p className="text-xs text-muted-foreground mt-2">Generated rosters are suggestions, not a guarantee of encounter balance. Review terrain, resources, enemy synergy and action economy.</p>
    </section>
  );
}
