import { Fragment } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { glossary, splitRuleText, type GlossaryEntry, type RuleTextContext } from "@/lib/glossary";

function Definition({ text, entry, focusable = true }: { text: string; entry: GlossaryEntry; focusable?: boolean }) {
  return <Tooltip>
    <TooltipTrigger asChild>
      <span tabIndex={focusable ? 0 : undefined} className="cursor-help decoration-dotted underline underline-offset-2 decoration-primary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm">{text}</span>
    </TooltipTrigger>
    <TooltipContent side="top" className="whitespace-normal text-left text-sm leading-relaxed" style={{ maxWidth: "min(24rem, calc(100vw - 2rem))" }}>
      <div className="font-semibold mb-1">{entry.term}</div>
      <div className="whitespace-pre-wrap font-normal">{entry.definition}</div>
    </TooltipContent>
  </Tooltip>;
}

/** Automatic matching in prose. Set focusable=false inside selection buttons. */
export function InlineRuleText({ text, focusable = true, context = "general" }: { text: string; focusable?: boolean; context?: RuleTextContext }) {
  return <>{splitRuleText(text, context).map((part, index) => part.entry ?
    <Definition key={index} text={part.text} entry={part.entry} focusable={focusable} /> :
    <Fragment key={index}>{part.text}</Fragment>)}</>;
}

/** Explicit labels (e.g. a weapon's Heavy property) need not obey prose exclusions. */
export function RuleTerm({ text, category, focusable = true }: { text: string; category?: string; focusable?: boolean }) {
  const term = text.toLowerCase();
  const candidates = glossary.filter(g => !category || g.category === category);
  const entry = candidates.find(g => [g.term, ...(g.aliases ?? [])].some(n => n.toLowerCase() === term)) ??
    candidates.filter(g => [g.term, ...(g.aliases ?? [])].some(n => term.startsWith(n.toLowerCase() + " ("))).sort((a,b) => b.term.length-a.term.length)[0];
  return entry ? <Definition text={text} entry={entry} focusable={focusable} /> : <>{text}</>;
}
