import { useEffect, useMemo, useState } from 'react';
import { Link, useSearch } from 'wouter';
import { Search, Bookmark } from 'lucide-react';
import { searchSite, searchCategories, searchEntries } from '@/lib/siteSearch';
import { readPreference, writePreference, isStringArray } from '@/lib/localPreferences';
import { InlineRuleText } from '@/components/InlineRuleText';
import { PageHeader } from '@/components/SitePrimitives';
const PAGE_SIZE=30;
export default function SiteSearchPage() {
  const search = useSearch();
  const params = useMemo(()=>new URLSearchParams(search),[search]);
  const [query,setQuery]=useState(params.get('q')??'');
  const [category,setCategory]=useState(()=>searchCategories.includes(params.get('category')??'')?params.get('category')!:'');
  const [savedOnly,setSavedOnly]=useState(false);
  const [saved,setSaved]=useState<string[]>(()=>readPreference('bookmarks',[],isStringArray));
  const [limit,setLimit]=useState(PAGE_SIZE);
  useEffect(()=>{setQuery(params.get('q')??'');setCategory(searchCategories.includes(params.get('category')??'')?params.get('category')!: '');setLimit(PAGE_SIZE);},[params]);
  useEffect(()=>writePreference('bookmarks',saved),[saved]);
  const results=useMemo(()=>searchSite(query,category,savedOnly?new Set(saved):undefined),[query,category,savedOnly,saved]);
  const selectedCategory=searchCategories.includes(category)?category:'';
  function toggle(id:string){setSaved(old=>old.includes(id)?old.filter(v=>v!==id):[...old,id]);}
  return <div className="bb-page"><PageHeader eyebrow="Reference / Search" title="Search Blades & Blasters" description="Search rules, class features, talents, equipment, enemies and guides. Every result links back to its source; expand a result to read its indexed text." />
    <div className="bb-panel mb-6 space-y-4"><label className="block text-sm font-semibold" htmlFor="site-search-input">Search rules and content</label><div className="flex items-center gap-2"><Search size={20} className="text-muted-foreground shrink-0"/><input id="site-search-input" type="search" className="bb-input flex-1 min-w-0" placeholder="e.g. Stunned, Force Lightning, ARC Trooper" value={query} onChange={e=>{setQuery(e.target.value);setLimit(PAGE_SIZE);}}/></div>
    <div className="flex flex-wrap items-center gap-3"><label className="text-sm">Category <select className="bb-input ml-2" value={selectedCategory} onChange={e=>{setCategory(e.target.value);setLimit(PAGE_SIZE);}}><option value="">All categories</option>{searchCategories.map(c=><option key={c}>{c}</option>)}</select></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={savedOnly} onChange={e=>{setSavedOnly(e.target.checked);setLimit(PAGE_SIZE);}}/>Bookmarks ({saved.length})</label><button className="bb-secondary" type="button" onClick={()=>{setQuery('');setCategory('');setSavedOnly(false);setLimit(PAGE_SIZE);}}>Reset</button></div></div>
    <p role="status" className="text-sm text-muted-foreground mb-4">{results.length} of {searchEntries.length} indexed entries. Bookmarks stay in this browser.</p>
    <div className="space-y-3">{results.slice(0,limit).map(entry=><article key={entry.id} className="bb-panel"><div className="flex items-start justify-between gap-4"><div className="min-w-0"><p className="bb-kicker">{entry.category}</p><h2 className="text-lg font-semibold break-words"><Link className="hover:underline text-primary" href={entry.href}>{entry.title}</Link></h2>{entry.keywords&&<p className="text-xs text-muted-foreground mt-1">{entry.keywords}</p>}</div><button type="button" className="bb-secondary shrink-0" aria-pressed={saved.includes(entry.id)} aria-label={`${saved.includes(entry.id)?'Remove bookmark for':'Bookmark'} ${entry.title}`} onClick={()=>toggle(entry.id)}><Bookmark size={17} fill={saved.includes(entry.id)?'currentColor':'none'}/></button></div><details className="mt-3"><summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">Read indexed content</summary><div className="whitespace-pre-wrap break-words text-sm leading-relaxed mt-3"><InlineRuleText text={entry.body}/></div></details><Link href={entry.href} className="inline-block mt-3 text-sm text-primary hover:underline">Open source →</Link></article>)}</div>
    {!results.length&&<div className="bb-panel text-muted-foreground">No matching entries. Try another term or clear the category filter.</div>}{limit<results.length&&<button type="button" className="bb-secondary mt-5" onClick={()=>setLimit(v=>v+PAGE_SIZE)}>Show more results ({results.length-limit} remaining)</button>}
  </div>;
}
