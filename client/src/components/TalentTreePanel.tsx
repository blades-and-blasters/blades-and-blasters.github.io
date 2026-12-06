// Talent Trees reference page — subclass tabs and selectable talent options.
import { useState, useEffect } from "react";


import { talentTrees, TalentTree, TalentTier } from "@/lib/gameData";
import { cn } from "@/lib/utils";
import { InlineRuleText } from "@/components/InlineRuleText";
import { readPreference,writePreference } from "@/lib/localPreferences";
const accentText: Record<string, string> = {
  blue:"text-blue-400",indigo:"text-indigo-400",teal:"text-teal-400",cyan:"text-cyan-400",sky:"text-sky-400",pink:"text-pink-400",rose:"text-rose-400",green:"text-green-400",lime:"text-lime-400",yellow:"text-yellow-400",red:"text-red-400",orange:"text-orange-400",amber:"text-amber-400",purple:"text-purple-400",
};
const accentBorder: Record<string, string> = {
  blue:"border-blue-400/40",indigo:"border-indigo-400/40",teal:"border-teal-400/40",cyan:"border-cyan-400/40",sky:"border-sky-400/40",pink:"border-pink-400/40",rose:"border-rose-400/40",green:"border-green-400/40",lime:"border-lime-400/40",yellow:"border-yellow-400/40",red:"border-red-400/40",orange:"border-orange-400/40",amber:"border-amber-400/40",purple:"border-purple-400/40",
};
const accentBg: Record<string, string> = {
  blue:"bg-blue-400/10",indigo:"bg-indigo-400/10",teal:"bg-teal-400/10",cyan:"bg-cyan-400/10",sky:"bg-sky-400/10",pink:"bg-pink-400/10",rose:"bg-rose-400/10",green:"bg-green-400/10",lime:"bg-lime-400/10",yellow:"bg-yellow-400/10",red:"bg-red-400/10",orange:"bg-orange-400/10",amber:"bg-amber-400/10",purple:"bg-purple-400/10",
};
const accentGlow: Record<string, string> = {
  blue:"shadow-blue-400/10",indigo:"shadow-indigo-400/10",teal:"shadow-teal-400/10",cyan:"shadow-cyan-400/10",sky:"shadow-sky-400/10",pink:"shadow-pink-400/10",rose:"shadow-rose-400/10",green:"shadow-green-400/10",lime:"shadow-lime-400/10",yellow:"shadow-yellow-400/10",red:"shadow-red-400/10",orange:"shadow-orange-400/10",amber:"shadow-amber-400/10",purple:"shadow-purple-400/10",
};
type TalentPlan=Record<string,string>;
const isTalentPlan=(v:unknown):v is TalentPlan=>!!v&&typeof v==="object"&&!Array.isArray(v)&&Object.values(v).every(x=>typeof x==="string");
function TierRow({ tier, accent, selected, onSelect }: { tier: TalentTier; accent: string; selected:string|null; onSelect:(id:string|null)=>void }) {
  return <div className="mb-4 bb-talent-tier">
    <div className="flex items-center gap-2 mb-2">
      <span className={cn("text-xs font-bold px-2 py-0.5 rounded border", accentText[accent] ?? "text-foreground", accentBorder[accent] ?? "border-border", accentBg[accent] ?? "bg-card")} style={{ fontFamily:"Rajdhani, sans-serif",letterSpacing:"0.08em" }}>TIER {tier.tier}</span>
      <div className="flex-1 h-px bg-border/40" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {tier.options.map((talent,index) => {
        const isSelected = selected === talent.id;
        const hasName = talent.name && talent.name.trim() !== "";
        return <button key={talent.id} id={`talent-${talent.id}`} aria-pressed={isSelected} onClick={() => onSelect(isSelected ? null : talent.id)} className={cn("bb-talent-node text-left glass-card rounded-lg p-4 border transition-all duration-150 focus:outline-none",isSelected ? cn(accentBorder[accent] ?? "border-border",accentBg[accent] ?? "bg-card","shadow-md",accentGlow[accent]) : "border-border/50 hover:border-border")}>
          {hasName ? <p className={cn("font-bold text-sm mb-1",isSelected ? accentText[accent] ?? "text-foreground" : "text-foreground")} style={{fontFamily:"Rajdhani, sans-serif"}}>{talent.name}{isSelected && <span className="ml-2 text-xs font-normal opacity-70">(selected)</span>}</p> : <div className="flex items-center gap-2 mb-2"><span className="text-sm font-semibold">Option {index===0?"A":"B"}</span>{isSelected && <span className="text-xs text-muted-foreground opacity-70">(selected)</span>}</div>}
          <p className="text-xs text-muted-foreground leading-relaxed"><InlineRuleText text={talent.description} focusable={false} /></p>
        </button>;
      })}
    </div>
  </div>;
}
function TreeCard({ tree, plan, onChange }: { tree: TalentTree; plan:TalentPlan; onChange:(key:string,id:string|null)=>void }) {
  const accent = tree.accent;
  return <div className="bb-talent-tree glass-card rounded-xl border border-border/50 overflow-hidden mb-8" data-talent-theme={accent}>
    <div className={cn("px-6 py-4 border-b border-border/50",accentBg[accent] ?? "bg-card/50")}>
      <div className="flex items-center gap-2 mb-1"><span className={cn("ability-tag text-xs",accentText[accent] ?? "text-foreground",accentBorder[accent] ?? "border-border",accentBg[accent] ?? "bg-card")}>Talent Tree</span></div>
      <h2 className={cn("text-2xl font-bold",accentText[accent] ?? "text-foreground")} style={{fontFamily:"Rajdhani, sans-serif"}}>{tree.name}</h2>
      <p className="text-sm text-muted-foreground mt-1 max-w-2xl"><InlineRuleText text={tree.description} /></p>
    </div>
    <div className="px-6 py-5">{tree.tiers.map(tier => <TierRow key={tier.tier} tier={tier} accent={accent} selected={plan[`${tree.id}:${tier.tier}`]??null} onSelect={id=>onChange(`${tree.id}:${tier.tier}`,id)} />)}</div>
  </div>;
}
export function TalentTreePanel({ treeId, requestedTalent }: { treeId: string; requestedTalent?: string | null }) {
  const [plan, setPlan] = useState<TalentPlan>(() => readPreference("talentPlan", {}, isTalentPlan));
  useEffect(() => writePreference("talentPlan", plan), [plan]);
  const tree = talentTrees.find(t => t.id === treeId);
  useEffect(() => {
    if (!requestedTalent || !tree) return;
    const frame = requestAnimationFrame(() => document.getElementById(`talent-${requestedTalent}`)?.scrollIntoView({block:"center"}));
    return () => cancelAnimationFrame(frame);
  }, [requestedTalent, tree]);
  function choose(key: string, id: string | null) {
    setPlan(old => { const next = {...old}; if (id === null) delete next[key]; else next[key] = id; return next; });
  }
  if (!tree) return <p className="bb-panel">No talent tree available.</p>;
  return <>
    <div className="bb-panel mb-4 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted-foreground">Your selections are saved in this browser for planning. This is not a character sheet or a legality check.</p>
      <button type="button" className="bb-secondary" onClick={() => setPlan(old => Object.fromEntries(Object.entries(old).filter(([key]) => !key.startsWith(`${treeId}:`))))}>Clear this tree</button>
    </div>
    <TreeCard key={tree.id} tree={tree} plan={plan} onChange={choose}/>
  </>;
}
export const talentTreeIntro = "Talent Trees provide optional specialisation paths available to any character. Each tree has four tiers — at each tier you choose one of two talents. Talent Points are given at the same time as Ability Score Increases.";
