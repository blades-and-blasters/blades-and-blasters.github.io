import { useEffect, useState } from "react";
import { Link, useSearch } from "wouter";
import { BookOpen, FileDown, Search } from "lucide-react";
import { RuleMarkdown } from "@/components/RuleMarkdown";
import { InlineRuleText } from "@/components/InlineRuleText";
import { playerQuickReference, gmQuickReference, referenceScanRows } from "@/lib/quickReference";
import type { QuickReferenceGroup } from "@/lib/quickReference";

interface Props {
  title: string;
  audience: string;
  description: string;
  groups: QuickReferenceGroup[];
  links: { href: string; label: string }[];
}

export function filterReference(groups: QuickReferenceGroup[], query: string): QuickReferenceGroup[] {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return groups;
  return groups.map(group => ({ ...group, sections: group.sections.filter(section => {
    const text = `${group.title} ${section.title} ${section.body} ${(referenceScanRows[section.id]??[]).flat().join(" ")}`.toLocaleLowerCase();
    return terms.every(term => text.includes(term));
  }) })).filter(group => group.sections.length > 0);
}

function QuickReferencePage({ title, audience, description, groups, links }: Props) {
  const [query, setQuery] = useState("");
  useEffect(()=>{const id=window.location.hash.slice(1);if(id)requestAnimationFrame(()=>{const el=document.getElementById(id);const detail=el?.querySelector("details");if(detail)detail.open=true;el?.scrollIntoView({block:"start"});});},[]);
  const visible = filterReference(groups, query);
  const count = visible.reduce((total, group) => total + group.sections.length, 0);
  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <header className="mb-6">
        <span className="ability-tag text-amber-400 border-amber-400/40 bg-amber-400/10"><BookOpen size={10} className="inline mr-1" /> {audience}</span>
        <h1 className="text-4xl font-bold text-foreground mt-2 mb-2" style={{ fontFamily: "Rajdhani, sans-serif" }}>{title}</h1>
        <p className="text-muted-foreground max-w-2xl"><InlineRuleText text={description} /> The full rules and specific abilities take precedence.</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-sm font-semibold text-primary">
          {links.map(link => <Link key={link.href} href={link.href} className="hover:underline">{link.label} →</Link>)}
          <a href="/reference/bb-quick-reference-draft.pdf" download className="inline-flex items-center gap-1 hover:underline"><FileDown size={16} /> Legacy printable reference (pre-v0.3.56 PDF)</a>
        </div>
        <div className="section-divider mt-5" />
      </header>
      <div className="mb-6">
        <label htmlFor="reference-search" className="block text-sm font-medium mb-2">Find a rule</label>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search size={18} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <input id="reference-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search topics, terms or effects…" className="w-full rounded-md border border-border bg-background pl-10 pr-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
          </div>
          {query && <button type="button" onClick={() => setQuery("")} className="text-sm font-semibold text-primary px-3 py-2 hover:underline">Clear</button>}
        </div>
        <p className="text-xs text-muted-foreground mt-2" role="status">{count} {count === 1 ? "section" : "sections"}{query.trim() ? " matching your search" : ""}</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[230px_minmax(0,1fr)] items-start">
        <nav aria-label={`${title} topics`} className="glass-card rounded-xl border border-border p-3 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto">
          <h2 className="text-sm uppercase tracking-wider font-semibold text-muted-foreground px-2 py-2">Jump to a topic</h2>
          {visible.map(group => <div key={group.title} className="mb-3 last:mb-0">
            <h3 className="px-2 py-1 text-xs font-semibold text-primary">{group.title}</h3>
            <ul className="grid gap-1 sm:grid-cols-2 xl:grid-cols-1">
              {group.sections.map(section => <li key={section.id}><a href={`#${section.id}`} onClick={event => { event.preventDefault(); const el=document.getElementById(section.id);const detail=el?.querySelector("details");if(detail)detail.open=true;el?.scrollIntoView({ block: "start" }); }} className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground">{section.title}</a></li>)}
            </ul>
          </div>)}
        </nav>
        <article className="min-w-0 space-y-6">
          {count === 0 && <div className="glass-card border border-border rounded-xl p-6 text-muted-foreground">No matching topics. Try a shorter search or clear the filter.</div>}
          {visible.map(group => <div key={group.title}>
            <h2 className="text-2xl font-bold text-foreground mb-3" style={{ fontFamily: "Rajdhani, sans-serif" }}>{group.title}</h2>
            <div className="bb-quick-scan">{group.sections.map(section => <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className={`glass-card rounded-lg border border-border p-3 scroll-mt-20 ${["conditions","weapon-properties","enemy-traits","grenades-items","ship-system-criticals","speeder-operation","vehicle-travel-landing"].includes(section.id)?"bb-quick-wide":""}`}>
              <h3 id={`${section.id}-heading`} className="text-lg font-semibold mb-2">{section.title}</h3>
              {referenceScanRows[section.id] && <table className="bb-hazard-table"><tbody>{referenceScanRows[section.id].map(([label,value])=><tr key={label}><th scope="row">{label}</th><td><InlineRuleText text={value} context={["environmental-exposure","tactical-hazards","vehicle-travel-landing"].includes(section.id)?"environmental":"general"}/></td></tr>)}</tbody></table>}
              {["environmental-exposure","tactical-hazards","speeder-operation","ship-system-criticals","vehicle-travel-landing"].includes(section.id)&&<Link className="text-primary underline text-sm mt-2 inline-block" href={section.id==="speeder-operation"?"/speeders#speeder-rules":section.id==="ship-system-criticals"?"/ships#systems-criticals":section.id==="vehicle-travel-landing"?"/environmental-hazards#vehicle-travel":"/environmental-hazards"}>Open source rules</Link>}
              <details key={`${section.id}:${query}`} open={query.trim()?true:undefined} className="mt-3">
                <summary className="text-sm">{referenceScanRows[section.id]?'Full details & exceptions':'Read reference'}</summary>
                <div className="text-foreground text-sm leading-relaxed [&_p]:my-2 [&_table]:text-sm [&_th]:text-left [&_th]:bg-muted [&_th]:p-2 [&_td]:p-2 [&_td]:border-t [&_td]:border-border overflow-x-auto mt-2"><RuleMarkdown>{section.body}</RuleMarkdown></div>
              </details>
            </section>)}</div>
          </div>)}
        </article>
      </div>
    </div>
  );
}

export function PlayerQuickReferencePage() {
  return <QuickReferencePage title="Player Quick Reference" audience="PLAYER" groups={playerQuickReference}
    description="Frequently used rules for combat, equipment, checks and resource recovery."
    links={[{ href: "/player-guide", label: "Player Guide" }, { href: "/rules", label: "Core Rules" }, { href: "/environmental-hazards", label: "Environmental Hazards" }]} />;
}

export function GMQuickReferencePage() {
  return <QuickReferencePage title="GM Quick Reference" audience="GAME MASTER" groups={gmQuickReference}
    description="Encounter budgets, enemy traits, structural damage and adjudication during operations."
    links={[{ href: "/gm-guide", label: "GM Guide" }, { href: "/environmental-hazards", label: "Environmental Hazards" }, { href: "/ships#systems-criticals", label: "Systems Criticals" }, { href: "/speeders#speeder-rules", label: "Speeder Rules" }, { href: "/encounter-calculator", label: "Encounter Calculator" }, { href: "/enemies", label: "Enemies" }, { href: "/quick-reference", label: "Player Quick Reference" }]} />;
}

export default function CombinedQuickReferencePage() {
  const gm = new URLSearchParams(useSearch()).get("audience") === "gm";
  return <><nav className="bb-class-nav flex flex-wrap gap-2" aria-label="Quick reference audience"><Link href="/quick-reference" className={`bb-secondary ${!gm?'bb-selected':''}`} aria-current={!gm?'page':undefined}>Player reference</Link><Link href="/quick-reference?audience=gm" className={`bb-secondary ${gm?'bb-selected':''}`} aria-current={gm?'page':undefined}>GM reference</Link></nav>{gm?<GMQuickReferencePage/>:<PlayerQuickReferencePage/>}</>;
}
