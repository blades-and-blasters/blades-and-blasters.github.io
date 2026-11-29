export function LevelFilter({ level, onChange }: {level: number | null; onChange: (level: number | null) => void}) {
  return <div className="glass-card rounded-lg border border-border/50 p-4 mb-5 flex flex-wrap items-center gap-3">
    <label className="font-semibold text-sm text-foreground" htmlFor="feature-level">Show features through</label>
    <select id="feature-level" className="bg-background border border-border rounded-md px-3 py-2 text-sm text-foreground" value={level ?? "all"} onChange={e => onChange(e.target.value === "all" ? null : Number(e.target.value))}>
      <option value="all">All levels</option>
      {Array.from({length:18}, (_,i) => <option key={i+1} value={i+1}>Level {i+1}</option>)}
    </select>
    <span className="text-xs text-muted-foreground">Filters feature levels only. Ability pools show available choices, not your learned abilities.</span>
  </div>;
}
