import { Link } from "wouter";
import { splitRuleText } from "@/lib/glossary";
export function RuleText({text}:{text:string}) {
  return <>{splitRuleText(text).map((part,i)=>part.entry ? <Link key={i} href={`/glossary/${part.entry.id}`} className="underline decoration-dotted underline-offset-2 text-primary hover:decoration-solid focus-visible:outline focus-visible:outline-2" title={part.entry.definition}>{part.text}</Link> : part.text)}</>;
}
