import { InlineRuleText } from "@/components/InlineRuleText";
import { useState } from "react";
import { Link } from "wouter";
import { FileDown, UserPlus } from "lucide-react";
import { classes } from "@/lib/gameData";
import { pregeneratedCharacters, pregenNotes, type PregeneratedCharacter } from "@/lib/pregeneratedCharacters";

const abilityNames = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];
const signed = (value: number) => `${value >= 0 ? "+" : ""}${value}`;
const assetRoot = `${import.meta.env.BASE_URL}pregens/`;
const fieldClass = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm";

// The reference uses only bold labels, plain paragraphs, and simple bullet lists.
function InlineText({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={i} className="font-semibold text-foreground"><InlineRuleText text={part.slice(2, -2)} /></strong>
      : <InlineRuleText key={i} text={part} />
  )}</>;
}

function ReferenceLines({ lines }: { lines: string[] }) {
  const blocks: { bullet: boolean; lines: string[] }[] = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const bullet = line.startsWith("- ");
    if (bullet && blocks[blocks.length - 1]?.bullet) {
      blocks[blocks.length - 1].lines.push(line.slice(2));
    } else {
      blocks.push({ bullet, lines: [bullet ? line.slice(2) : line] });
    }
  }
  return <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
    {blocks.map((block, i) => block.bullet
      ? <ul key={i} className="list-disc pl-5 space-y-1">{block.lines.map((line, j) => <li key={j}><InlineText text={line} /></li>)}</ul>
      : <p key={i}><InlineText text={block.lines[0]} /></p>)}
  </div>;
}

function CharacterCard({ character }: { character: PregeneratedCharacter }) {
  const c = character;
  const parent = classes.find(x => x.name === c.className);
  const subclass = parent?.subclasses.find(x => x.name === c.subclass);
  const tactics = c.sections.find(s => s.title === "How to play");
  return (
    <article className="glass-card rounded-lg border border-border p-4 sm:p-5 min-w-0" id={`pregen-${c.id}`}>
      <div className="text-xs text-primary uppercase tracking-wider font-semibold">{c.className} · {c.subclass} · Level 5</div>
      <h2 className="text-2xl font-bold mt-1" style={{fontFamily:"Rajdhani, sans-serif"}}>{c.name}</h2>
      <p className="text-sm text-muted-foreground mt-1"><InlineRuleText text={c.concept} /></p>
      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 rounded-md bg-muted/30 p-3">
        {[ ["HP", c.hp], ["AC", c.ac], ["Initiative", signed(c.initiative)], ["Movement", `${c.speed}ft`] ].map(([label, value]) =>
          <div key={label}><dt className="text-xs text-muted-foreground">{label}</dt><dd className="text-xl font-semibold mono">{value}</dd></div>)}
      </dl>
      <dl className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3 text-center">
        {c.scores.map((score, i) => <div key={abilityNames[i]} className="rounded-md border border-border p-2">
          <dt className="text-xs text-muted-foreground">{abilityNames[i]}</dt>
          <dd className="font-bold mono">{score} <span className="text-xs text-muted-foreground">({signed(Math.floor((score - 10) / 2))})</span></dd>
        </div>)}
      </dl>
      {tactics && <section className="mt-4"><h3 className="font-semibold text-sm mb-1">How to play</h3><ReferenceLines lines={tactics.lines}/></section>}
      <details className="mt-4 border-t border-border pt-3">
        <summary className="cursor-pointer text-primary font-semibold text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Full character reference</summary>
        <div className="mt-4 space-y-5">
          <section>
            <h3 className="text-lg font-semibold mb-2">Character details</h3>
            <p className="text-sm text-muted-foreground mb-2">Hit Dice: {c.hitDice} · Proficiency Bonus: +3 · Supplies: 5</p>
            <ReferenceLines lines={c.details}/>
          </section>
          {c.sections.filter(s=>s.title!=="How to play").map(section => <section key={section.title}>
            <h3 className="text-lg font-semibold mb-2 border-b border-border pb-1">{section.title}</h3>
            <ReferenceLines lines={section.lines}/>
          </section>)}
          {parent && subclass && <Link href={`/classes/${parent.id}/${subclass.id}`} className="text-primary hover:underline text-sm">Full {c.subclass} rules and progression</Link>}
        </div>
      </details>
    </article>
  );
}

export default function PregeneratedCharactersPage() {
  const [classFilter, setClassFilter] = useState("all");
  const [search, setSearch] = useState("");
  const classNames = Array.from(new Set(pregeneratedCharacters.map(c => c.className)));
  const query = search.trim().toLowerCase();
  const visible = pregeneratedCharacters.filter(c =>
    (classFilter === "all" || c.className === classFilter) &&
    `${c.name} ${c.className} ${c.subclass} ${c.concept}`.toLowerCase().includes(query));
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
      <header className="mb-6">
        <div className="text-xs uppercase tracking-wider font-semibold text-primary mb-2">Player resources · Character creation</div>
        <h1 className="text-4xl font-bold text-foreground mb-2" style={{fontFamily:"Rajdhani, sans-serif"}}><UserPlus size={28} className="inline mr-2"/>Pregenerated Characters</h1>
        <p className="text-muted-foreground max-w-3xl">Sixteen Level 5 example characters, one for each subclass. Pick a character for a one-shot, adapt a build for your campaign, or use these references to learn how the subclasses play.</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-sm">
          <a href={`${assetRoot}level5-pregens.pdf`} download className="inline-flex items-center gap-2 text-primary hover:underline"><FileDown size={16}/> Printable sheets (PDF)</a>
          <a href={`${assetRoot}level5-pregens.md`} download className="inline-flex items-center gap-2 text-primary hover:underline"><FileDown size={16}/> Detailed reference (Markdown)</a>
          <Link href="/character-creation" className="text-primary hover:underline">Character Creation</Link>
        </div>
        <div className="section-divider mt-5"/>
      </header>
      <details className="rounded-lg border border-border p-4 mb-5">
        <summary className="cursor-pointer font-semibold text-sm">Build assumptions and GM notes</summary>
        <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{pregenNotes}</p>
      </details>
      <p className="text-sm text-muted-foreground mb-4">These are fixed example builds, not live character sheets. The Sniper's loaned rifle is optional; companion statistics and ambiguous ability-resolution conventions should be confirmed with the GM.</p>
      <div className="grid gap-3 sm:grid-cols-2 mb-3">
        <label className="text-sm space-y-1"><span>Class</span><select className={fieldClass} value={classFilter} onChange={e => setClassFilter(e.target.value)}><option value="all">All classes</option>{classNames.map(name => <option key={name} value={name}>{name}</option>)}</select></label>
        <label className="text-sm space-y-1"><span>Search characters</span><input type="search" className={fieldClass} value={search} onChange={e => setSearch(e.target.value)} placeholder="Name or subclass"/></label>
      </div>
      <div className="flex justify-between items-center mb-4 text-sm">
        <p aria-live="polite" className="text-muted-foreground">Showing {visible.length} of {pregeneratedCharacters.length} characters</p>
        {(classFilter !== "all" || search) && <button type="button" className="text-primary hover:underline" onClick={() => {setClassFilter("all");setSearch("");}}>Reset filters</button>}
      </div>
      {visible.length === 0 ? <p className="text-muted-foreground p-5 border border-border rounded-lg">No characters match your filters.</p> :
        <div className="grid gap-4 xl:grid-cols-2 items-start">{visible.map(character => <CharacterCard key={character.id} character={character}/>)}</div>}
    </div>
  );
}
