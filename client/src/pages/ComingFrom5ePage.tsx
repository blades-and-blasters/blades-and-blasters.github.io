import { useEffect } from "react";
// ComingFrom5ePage.tsx — Player onboarding guide
import { BookOpen, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { RuleMarkdown } from "@/components/RuleMarkdown";
import { comingFrom5eGuide } from "@/lib/gameData";
const [intro, ...sections] = comingFrom5eGuide.split(/\n(?=## )/);
const topics = sections.map((section, index) => {
  const [heading, ...body] = section.split("\n");
  return { id: `transition-topic-${index + 1}`, title: heading.slice(3), body: body.join("\n").trim() };
});
const contentStyle = "text-foreground text-sm sm:text-base leading-relaxed [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:my-3 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_li]:my-1 [&_table]:text-sm [&_th]:text-left [&_th]:bg-muted [&_th]:p-2 [&_td]:p-2 [&_td]:border-t [&_td]:border-border [&_strong]:font-semibold overflow-x-auto";
const topicReferences: Record<string, { href: string; label: string }[]> = {
  "transition-topic-1": [{ href: "/rules#skills", label: "Skills" }, { href: "/character-creation", label: "Character Creation" }, { href: "/talent-trees", label: "Talent Trees" }],
  "transition-topic-2": [{ href: "/force-abilities", label: "Force Abilities" }, { href: "/classes", label: "Class resources" }, { href: "/gadgets", label: "Gadgets" }],
  "transition-topic-3": [{ href: "/rules#exposure", label: "Exposure" }, { href: "/rules#cover", label: "Cover" }, { href: "/rules#environmental-destruction", label: "Environmental Destruction" }],
  "transition-topic-4": [{ href: "/rules#turn-structure", label: "Turn Structure" }, { href: "/rules#duration-rounding", label: "Timing" }, { href: "/rules#condition-stunned", label: "Conditions" }, { href: "/enemies", label: "Enemy traits" }],
  "transition-topic-5": [{ href: "/weapons", label: "Weapons" }, { href: "/armor", label: "Armor" }, { href: "/stances", label: "Styles" }, { href: "/items", label: "Items" }],
  "transition-topic-6": [{ href: "/rules#damage", label: "Damage & Shields" }, { href: "/rules#core-short-rest-vs-long-rest", label: "Resting" }, { href: "/rules#core-collective-rolls", label: "Collective Rolls" }],
  "transition-topic-7": [{ href: "/speeders", label: "Speeders" }, { href: "/ships", label: "Starships" }],
  "transition-topic-8": [{ href: "/environmental-hazards", label: "Environmental Hazards" }, { href: "/quick-reference", label: "Quick Reference" }],
};
const nextPages = [
  { href: "/character-creation", label: "Create a character" },
  { href: "/classes", label: "Explore classes and subclasses" },
  { href: "/rules", label: "Read the Core Rules" },
  { href: "/gm-guide", label: "Explore the GM Guide" },
];
export default function ComingFrom5ePage() {
  useEffect(()=>{const id=window.location.hash.slice(1);if(!id)return;const frame=requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:"start"}));return()=>cancelAnimationFrame(frame);},[]);
  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <header className="mb-8">
        <span className="ability-tag text-blue-400 border-blue-400/40 bg-blue-400/10"><BookOpen size={12} className="inline mr-1" /> Player Guide</span>
        <h1 className="text-4xl font-bold text-foreground mt-3 mb-2" style={{ fontFamily: "Rajdhani, sans-serif" }}>Coming from D&amp;D or SW5e?</h1>
        <p className="text-muted-foreground max-w-2xl">What changes at the table: ability scores, attacks, positioning, conditions, equipment, recovery and more.</p>
        <div className="section-divider mt-5" />
      </header>
      <div className="grid gap-6 xl:grid-cols-[230px_minmax(0,1fr)] items-start">
        <nav aria-label="Guide topics" className="glass-card rounded-xl p-3 border border-border xl:sticky xl:top-6 xl:max-h-[calc(100vh-3rem)] xl:overflow-y-auto">
          <h2 className="text-sm uppercase tracking-wider font-semibold text-muted-foreground px-2 py-2">On this page</h2>
          <ol className="grid gap-1 sm:grid-cols-2 xl:grid-cols-1">
            {topics.map((topic) => (
              <li key={topic.id}>
                <button type="button" onClick={() => document.getElementById(topic.id)?.scrollIntoView({ block: "start" })} className="w-full text-left rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">{topic.title}</button>
              </li>
            ))}
          </ol>
        </nav>
        <article className="min-w-0 glass-card rounded-xl border border-border p-4 sm:p-6 lg:p-8">
          <div className={contentStyle}><RuleMarkdown>{intro.trim()}</RuleMarkdown></div>
          {topics.map((topic) => (
            <section key={topic.id} id={topic.id} className="scroll-mt-20 lg:scroll-mt-6 mt-8 pt-5 border-t border-border/50">
              <h2 className="text-2xl font-bold text-foreground mb-3" style={{ fontFamily: "Rajdhani, sans-serif" }}>{topic.title}</h2>
              <div className={contentStyle}><RuleMarkdown>{topic.body}</RuleMarkdown></div>
              {topicReferences[topic.id] && (
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <span className="text-muted-foreground font-semibold">Full rules:</span>
                  {topicReferences[topic.id].map(reference => (
                    <Link key={reference.href} href={reference.href} className="text-primary hover:underline">{reference.label}</Link>
                  ))}
                </div>
              )}
            </section>
          ))}
          <div className="section-divider my-6" />
          <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "Rajdhani, sans-serif" }}>Ready to play?</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {nextPages.map((page) => (
              <Link key={page.href} href={page.href} className="flex items-center justify-between gap-2 rounded-md border border-border p-3 text-sm text-primary hover:bg-accent transition-colors">{page.label}<ChevronRight size={16} className="shrink-0" /></Link>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
