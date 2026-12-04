import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { ChevronRight } from 'lucide-react';
import { InlineRuleText } from './InlineRuleText';
export function PageHeader({eyebrow, title, description, children}: {eyebrow?:string; title:string; description?:string; children?:ReactNode}) {
  return <header className="bb-page-header mb-8"><div className="bb-kicker">{eyebrow}</div><h1 className="bb-title">{title}</h1>{description && <p className="text-muted-foreground leading-relaxed max-w-3xl mt-2"><InlineRuleText text={description}/></p>}{children}</header>;
}
export function PortalLink({href, title, description, icon}: {href:string; title:string; description:string; icon?:ReactNode}) {
  return <Link href={href} className="bb-portal group"><span className="bb-portal-icon">{icon}</span><span className="min-w-0 flex-1"><span className="block font-semibold text-foreground">{title}</span><span className="block text-sm text-muted-foreground mt-1 leading-relaxed"><InlineRuleText text={description} focusable={false}/></span></span><ChevronRight size={17} className="shrink-0 text-muted-foreground group-hover:text-primary" /></Link>;
}
