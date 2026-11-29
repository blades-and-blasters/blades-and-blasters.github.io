import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { glossary } from "@/lib/glossary";
export default function GlossaryPage(){
 const {term}=useParams<{term?:string}>();
 const [query,setQuery]=useState(""); const [category,setCategory]=useState("All");
 useEffect(()=>{setQuery("");setCategory("All");},[term]);
 const selected=glossary.find(x=>x.id===term);
 const q=query.trim().toLowerCase();
 const entries=glossary.filter(x=>(category==="All"||x.category===category)&&(!q||[x.term,x.definition,...(x.aliases??[])].some(v=>v.toLowerCase().includes(q))));
 const categories=["All",...Array.from(new Set(glossary.map(x=>x.category))).sort()];
 return <main className="p-6 lg:p-8 max-w-5xl mx-auto">
  <h1 className="text-4xl font-bold text-foreground mb-2" style={{fontFamily:"Rajdhani, sans-serif"}}>Rules Glossary</h1>
  <p className="text-muted-foreground mb-6">Look up mechanical terms, conditions, weapon properties, Force Abilities and Gadgets. Full reference pages remain authoritative.</p>
  {term && <div className="glass-card rounded-lg p-5 border border-primary/40 mb-6">
   <Link href="/glossary" className="text-primary underline text-sm">All glossary terms</Link>
   {selected?<><h2 className="text-2xl font-bold mt-3">{selected.term}</h2><p className="text-xs text-muted-foreground mb-3">{selected.category}</p><p className="whitespace-pre-line text-sm leading-relaxed">{selected.definition}</p><Link href={selected.href} className="text-primary underline text-sm mt-3 inline-block">Open full reference</Link></>:<p className="mt-3">Term not found. Search below.</p>}
  </div>}
  <div className="flex flex-wrap gap-3 mb-4">
   <label className="flex-1 min-w-[12rem] text-sm">Search terms<input className="block w-full rounded border border-border bg-background px-3 py-2 mt-1" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. Exposure or Melting"/></label>
   <label className="text-sm">Category<select className="block rounded border border-border bg-background px-3 py-2 mt-1" value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
  </div>
  <p className="text-xs text-muted-foreground mb-4" aria-live="polite">{entries.length} terms</p>
  {entries.length===0&&<p>No matching terms.</p>}
  <div className="space-y-3">{entries.map(x=><article key={x.id} className="glass-card rounded-lg border border-border/50 p-4"><div className="flex flex-wrap justify-between gap-2"><h2 className="font-bold text-lg"><Link href={`/glossary/${x.id}`} className="hover:text-primary">{x.term}</Link></h2><span className="text-xs text-muted-foreground">{x.category}</span></div><p className="text-sm whitespace-pre-line leading-relaxed mt-2">{x.definition}</p><Link href={x.href} className="text-primary underline text-xs mt-2 inline-block">Full reference</Link></article>)}</div>
 </main>;
}
