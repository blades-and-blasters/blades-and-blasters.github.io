import { Fragment } from "react";
import { Link } from "wouter";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { splitRuleText, glossaryHref } from "@/lib/glossary";

// Link to authoritative source rules while providing an immediate definition.
export function RuleText({ text }: { text: string }) {
  return <>{splitRuleText(text).map((part, index) => part.entry ? (
    <Tooltip key={index}>
      <TooltipTrigger asChild>
        <Link href={glossaryHref(part.entry)} className="underline decoration-dotted underline-offset-2 text-primary hover:decoration-solid focus-visible:outline focus-visible:outline-2">{part.text}</Link>
      </TooltipTrigger>
      <TooltipContent side="top" className="whitespace-normal text-left text-sm leading-relaxed" style={{ maxWidth: "min(24rem, calc(100vw - 2rem))" }}>
        <div className="font-semibold mb-1">{part.entry.term}</div>
        <div className="whitespace-pre-wrap font-normal">{part.entry.definition}</div>
      </TooltipContent>
    </Tooltip>
  ) : <Fragment key={index}>{part.text}</Fragment>)}</>;
}
