import { Link, useSearch } from "wouter";
import { classes } from "@/lib/gameData";
import { TalentTreePanel, talentTreeIntro } from "@/components/TalentTreePanel";
import { InlineRuleText } from "@/components/InlineRuleText";
import { PageHeader } from "@/components/SitePrimitives";

export default function TalentTreesPage() {
  const params = new URLSearchParams(useSearch());
  const requested = params.get("tab");
  const tabs = classes.flatMap(c => c.subclasses.map(s => ({ classId: c.id, id: s.id, name: s.name })));
  const active = tabs.find(t => t.id === requested) ?? tabs.find(t => t.classId === classes.find(c => c.name === requested)?.id) ?? tabs[0];
  return <div className="bb-page">
    <PageHeader eyebrow="Character tools" title="Compare Talent Trees" description="Browse all talent trees from one place." />
    <p className="text-muted-foreground mb-4"><InlineRuleText text={talentTreeIntro}/></p>
    <div className="bb-panel mb-6 space-y-2" aria-label="Talent trees">{classes.map(c => <div key={c.id} className="flex flex-wrap gap-2 items-center"><span className="text-sm text-muted-foreground w-32">{c.name}</span>{c.subclasses.map(s => <Link key={s.id} href={`/talent-trees?tab=${s.id}`} className={`bb-secondary ${active.id===s.id?'bb-selected':''}`} aria-current={active.id===s.id?'page':undefined}>{s.name}</Link>)}</div>)}</div>
    <Link className="bb-secondary mb-4 inline-block" href={`/classes/${active.classId}/${active.id}?view=talents`}>Open subclass workspace</Link>
    <TalentTreePanel treeId={active.id} requestedTalent={params.get("talent")}/>
  </div>;
}
