import { useEffect, useState } from "react";
import { InlineRuleText } from "@/components/InlineRuleText";
import { Link, useSearch } from "wouter";
import { classes, playerSubclassGuides } from "@/lib/gameData";

const choices = classes.flatMap((parent) =>
  parent.subclasses.filter((subclass) => playerSubclassGuides[subclass.id])
    .map((subclass) => ({ parent, subclass }))
);

export default function SubclassGuides() {
  const search=useSearch();
  const requested=new URLSearchParams(search).get("subclass");
  const [selected, setSelected] = useState(()=>choices.find(x=>x.subclass.id===requested)?.subclass.id??choices[0]?.subclass.id??"");
  useEffect(()=>{if(choices.some(x=>x.subclass.id===requested))setSelected(requested!);},[requested]);
  const active = choices.find(({ subclass }) => subclass.id === selected);
  if (!active) return null;
  const advice = playerSubclassGuides[active.subclass.id];

  return (
    <div className="mt-6 space-y-6">
      <div role="group" aria-label="Choose a subclass" className="grid gap-3 sm:grid-cols-2">
        {classes.map((parent) => (
          <div key={parent.id} role="group" aria-label={parent.name} className="min-w-0 rounded-lg border border-border p-3">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{parent.name}</h3>
            <div className="grid grid-cols-2 gap-2">
              {parent.subclasses.filter((subclass) => playerSubclassGuides[subclass.id]).map((subclass) => (
                <button
                  key={subclass.id}
                  type="button"
                  aria-pressed={subclass.id === selected}
                  aria-controls="subclass-guide-content"
                  onClick={() => setSelected(subclass.id)}
                  className={`min-w-0 break-words rounded-md border px-2 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    subclass.id === selected
                      ? "border-primary/40 bg-primary/15 font-semibold text-primary"
                      : "border-transparent bg-muted/40 text-foreground hover:bg-accent"
                  }`}
                >
                  {subclass.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <section id="subclass-guide-content" aria-labelledby="subclass-guide-heading" className="rounded-xl border border-border p-4 sm:p-6">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{active.parent.name}</div>
        <h3 id="subclass-guide-heading" aria-live="polite" className="mt-1 text-3xl font-bold text-foreground" style={{ fontFamily: "Rajdhani, sans-serif" }}>{active.subclass.name}</h3>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground"><InlineRuleText text={advice.summary} /></p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <Link href={`/classes/${active.parent.id}/${active.subclass.id}`} className="text-sm font-semibold text-primary hover:underline">Subclass Rules →</Link>
          <Link href={`/classes/${active.parent.id}`} className="text-sm font-semibold text-primary hover:underline">Class Rules →</Link>
          <Link href={`/classes/${active.parent.id}/${active.subclass.id}?view=talents`} className="text-sm font-semibold text-primary hover:underline">Talent Trees →</Link>
        </div>
        <div className="section-divider my-5" />
        <div className="space-y-5">
          {advice.sections.map((section) => (
            <div key={section.title}>
              <h4 className="mb-2 text-lg font-semibold text-foreground"><InlineRuleText text={section.title} /></h4>
              <p className="text-sm sm:text-base leading-relaxed text-foreground"><InlineRuleText text={section.description} /></p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
