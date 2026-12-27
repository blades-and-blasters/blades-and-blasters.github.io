import {useEffect,useState, type ReactNode} from 'react';
import {Link} from 'wouter';
import {environmentalHazards,environmentalRules,exposureLevels,planetaryProfiles,weatherFrequency,vehicleHazardRows,vehicleHazardRules,starshipHazards,starshipHazardRules,type EnvironmentalHazard} from '@/lib/environmentalHazards';
import {items,armorModifications,speederModules,shipModules} from '@/lib/gameData';
import {InlineRuleText} from '@/components/InlineRuleText';
const escapeRegex=(s:string)=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const equipment = [...items.map(x=>({name:x.name,href:`/items?item=${x.id}`})),...armorModifications.map(x=>({name:x.name,href:`/armor?mod=${x.id}`})),...shipModules.map(x=>({name:x.name,href:`/ships#ship-module-${x.id}`}))].sort((a,b)=>b.name.length-a.name.length);
function Protection({text}:{text:string}){
 const parts:ReactNode[]=[]; let remaining=text;
 while(remaining){const matches=equipment.map(x=>({...x,index:remaining.search(new RegExp(`(?<![\\w])${escapeRegex(x.name)}(?![\\w])`))})).filter(x=>x.index>=0).sort((a,b)=>a.index-b.index||b.name.length-a.name.length);const m=matches[0];if(!m){parts.push(<InlineRuleText context="environmental" key={parts.length} text={remaining}/>);break;}if(m.index)parts.push(<InlineRuleText context="environmental" key={parts.length} text={remaining.slice(0,m.index)}/>);parts.push(<Link key={parts.length} href={m.href} className="text-primary underline underline-offset-2">{m.name}</Link>);remaining=remaining.slice(m.index+m.name.length);}
 return <>{parts}</>;
}
const vehicleByHazard = new Map(vehicleHazardRows.map(row=>[row.hazardId,row]));
const lodging = speederModules.find(module=>module.id==='deployable-lodging')!;
function VehicleTravel({visibleIds}:{visibleIds:ReadonlySet<string>}){
 const rows=vehicleHazardRows.filter(row=>visibleIds.has(row.hazardId));
 return <section id="vehicle-travel" className="space-y-3 scroll-mt-20">
  <h3 className="text-xl font-bold">Vehicle travel and landing</h3>
  <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
   {vehicleHazardRules.map(rule=><li key={rule}><InlineRuleText context="environmental" text={rule}/></li>)}
  </ul>
  <div className="overflow-x-auto">
   <table className="bb-hazard-table">
    <thead><tr><th>Hazard</th><th>Speeder travel</th><th>Starship landing</th></tr></thead>
    <tbody>{rows.map(row=><tr key={row.hazardId} id={`vehicle-hazard-${row.hazardId}`} className="scroll-mt-20">
     <th scope="row"><a href={`#hazard-${row.hazardId}`} className="text-primary underline">{row.name}</a></th>
     <td><InlineRuleText context="environmental" text={row.speeder}/></td>
     <td><InlineRuleText context="environmental" text={row.starship}/></td>
    </tr>)}</tbody>
   </table>
   {!rows.length&&<p className="text-muted-foreground text-sm mt-2">No matching vehicle-specific hazards.</p>}
  </div>
  <p className="text-sm text-muted-foreground"><Link href="/speeders#speeder-module-deployable-lodging" className="text-primary underline">Deployable Lodging</Link> protects a resting party while the speeder is parked; it does not improve travel or landing checks.</p>
  <div className="flex flex-wrap gap-4 text-sm"><Link href="/speeders#speeder-rules" className="text-primary underline">Core Speeder Rules</Link><Link href="/ships#ship-rules" className="text-primary underline">Starship rules</Link></div>
 </section>;
}
function StarshipHazards({hazards}:{hazards:EnvironmentalHazard[]}){
 return <section id="starship-hazards" className="space-y-4 scroll-mt-20">
  <h2 className="text-2xl font-bold">Starship &amp; Spaceflight Hazards</h2>
  <p className="text-sm text-muted-foreground">For ships navigating dangerous regions of space or fighting within them. These effects are distinct from personal exposure and planetary landing checks.</p>
  <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">{starshipHazardRules.map(rule=><li key={rule}><InlineRuleText context="environmental" text={rule}/></li>)}</ul>
  <Link href="/ships#ship-rules" className="text-primary underline text-sm">General starship rules</Link>
  {(['Strategic','Tactical'] as const).map(layer=><div key={layer} className="space-y-3"><h3 className="text-xl font-bold">{layer} spaceflight hazards</h3>
   {[...new Set(hazards.filter(h=>h.layer===layer).map(h=>h.category))].map(category=><div key={category}><h4 className="text-lg font-semibold text-primary mb-2">{category}</h4>
    <div className="overflow-x-auto"><table className="bb-hazard-table"><thead><tr><th>Hazard</th><th>Mechanical effect</th><th>Countermeasures</th></tr></thead><tbody>{hazards.filter(h=>h.layer===layer&&h.category===category).map(h=><tr key={h.id} id={`hazard-${h.id}`} className="scroll-mt-20"><th scope="row">{h.name}</th><td><InlineRuleText context="environmental" text={h.effect}/></td><td><Protection text={h.protection}/></td></tr>)}</tbody></table></div>
   </div>)}
   {!hazards.some(h=>h.layer===layer)&&<p className="text-sm text-muted-foreground">No matching {layer.toLowerCase()} spaceflight hazards.</p>}
  </div>)}
 </section>;
}
export default function EnvironmentalHazardsPage(){
 const [query,setQuery]=useState('');
 useEffect(()=>{const id=window.location.hash.slice(1);if(id)requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));},[]);
 const matches=(h:EnvironmentalHazard,ship=false)=>{
  const vehicle=vehicleByHazard.get(h.id);
  const text=`${ship?'starship spaceflight ship ':''}${h.name} ${h.id.replace(/-/g,' ')} ${h.category} ${h.layer} ${h.effect} ${h.protection} ${vehicle?`speeder ${vehicle.speeder} starship ${vehicle.starship}`:''}`.toLowerCase();
  return query.toLowerCase().trim().split(/\s+/).every(t=>text.includes(t));
 };
 const filtered=environmentalHazards.filter(h=>matches(h));
 const filteredShips=starshipHazards.filter(h=>matches(h,true));
 return <main className="bb-page space-y-8">
 <header><h1 className="text-4xl font-bold mb-2">Environmental Hazards</h1><p className="text-muted-foreground">Prepare for planetary environments and spaceflight hazards, then navigate tactical dangers during encounters. Default values can be adjusted by the GM.</p><div className="section-divider mt-5"/></header>
 <nav className="flex flex-wrap gap-3 text-sm text-primary" aria-label="Hazard sections">{[['exposure','Exposure rules'],['strategic','Strategic hazards'],['vehicle-travel','Vehicle travel & landing'],['tactical','Tactical hazards'],['starship-hazards','Starship hazards'],['profiles','Planetary profiles'],['weather','Weather generation'],['protection','Protective equipment']].map(([id,label])=><a key={id} href={`#${id}`} className="underline">{label}</a>)}</nav>
 <section id="exposure" className="space-y-3 scroll-mt-20"><h2 className="text-2xl font-bold">General environmental rules</h2><div className="overflow-x-auto"><table className="bb-hazard-table"><thead><tr><th>Exposure severity</th><th>CON save DC</th><th>Interval</th></tr></thead><tbody>{exposureLevels.map(x=><tr key={x.severity}><th scope="row">{x.severity}</th><td>{x.dc}</td><td>{x.interval}</td></tr>)}</tbody></table></div><ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">{environmentalRules.map(r=><li key={r}><InlineRuleText context="environmental" text={r}/></li>)}</ul><Link href="/rules" className="text-primary underline text-sm">Core Rules</Link></section>
 <div><label htmlFor="hazard-search" className="block font-semibold text-sm mb-2">Find a hazard or countermeasure</label><input id="hazard-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. cold, goggles, DC 13…" className="w-full rounded-md border border-border bg-background p-3 text-sm"/><p className="text-xs text-muted-foreground mt-2" role="status">{filtered.length+filteredShips.length} of {environmentalHazards.length+starshipHazards.length} hazards</p></div>
 {(['Strategic','Tactical'] as const).map(layer=><section key={layer} id={layer.toLowerCase()} className="space-y-4 scroll-mt-20"><h2 className="text-2xl font-bold">{layer} Hazards</h2><p className="text-sm text-muted-foreground">{layer==='Strategic'?'Operation preparation, travel and prolonged exposure.':'Localized encounter hazards, immediate events and battlefield positioning.'}</p>{[...new Set(filtered.filter(h=>h.layer===layer).map(h=>h.category))].map(cat=><div key={cat}><h3 className="text-lg font-semibold text-primary mb-2">{cat}</h3><div className="overflow-x-auto"><table className="bb-hazard-table"><thead><tr><th>Hazard</th><th>Mechanical effect</th><th>Countermeasures</th></tr></thead><tbody>{filtered.filter(h=>h.layer===layer&&h.category===cat).map(h=><tr key={h.id} id={`hazard-${h.id}`} className="scroll-mt-20"><th scope="row">{h.name}</th><td><InlineRuleText context="environmental" text={h.effect}/>{vehicleByHazard.has(h.id)&&<div className="mt-1"><a href={`#vehicle-hazard-${h.id}`} className="text-sm text-primary underline">Vehicle effects</a></div>}</td><td><Protection text={h.protection}/></td></tr>)}</tbody></table></div></div>)}{!filtered.some(h=>h.layer===layer)&&<p className="text-muted-foreground text-sm">No matching {layer.toLowerCase()} hazards.</p>}{layer==='Strategic'&&<VehicleTravel visibleIds={new Set(filtered.map(h=>h.id))}/>}</section>)}
 <StarshipHazards hazards={filteredShips}/>
 <section id="profiles" className="scroll-mt-20"><h2 className="text-2xl font-bold mb-2">Planetary environmental profiles</h2><p className="text-muted-foreground text-sm mb-3">Examples, not mandatory hazards for every region.</p><table className="bb-hazard-table"><tbody>{planetaryProfiles.map(([name,hazards])=><tr key={name}><th scope="row">{name}</th><td>{hazards.split(', ').map((n,i)=>{const h=environmentalHazards.find(x=>x.name===n);return <span key={n}>{i?', ':''}{h?<a href={`#hazard-${h.id}`} onClick={event=>{event.preventDefault();setQuery('');requestAnimationFrame(()=>document.getElementById(`hazard-${h.id}`)?.scrollIntoView({block:"start"}));}} className="text-primary underline">{n}</a>:n}</span>;})}</td></tr>)}</tbody></table></section>
 <section id="weather" className="scroll-mt-20"><h2 className="text-2xl font-bold mb-2">Optional weather generation</h2><p className="text-sm text-muted-foreground mb-3">At the beginning of each day of outdoor operations, roll 1d6 for each relevant non-persistent weather event. The GM determines severity and duration; persistent events require no roll.</p><table className="bb-hazard-table"><thead><tr><th>Frequency</th><th>Event occurs on</th></tr></thead><tbody>{weatherFrequency.map(([n,d])=><tr key={n}><th scope="row">{n}</th><td>{d}</td></tr>)}</tbody></table></section>
 <section id="protection" className="scroll-mt-20"><h2 className="text-2xl font-bold mb-2">Protective equipment</h2><div className="overflow-x-auto"><table className="bb-hazard-table"><thead><tr><th>Equipment</th><th>Cost</th><th>Effect</th></tr></thead><tbody>{[...items.filter(x=>['insulated-clothing','atmospheric-filter-mask','magnetic-boots','environmental-suit','vacuum-suit','rebreather','goggles','cooling-suit','atmospheric-analyzer','emergency-shelter','null-g-maneuver-pack','underwater-propulsion-unit'].includes(x.id)).map(x=>({name:x.name,cost:x.price,desc:x.description,href:`/items?item=${x.id}`})),...armorModifications.filter(x=>['thermal-regulation','radiation-shielding','airtight-seals','load-distribution','traction-system','stabilizing-struts','grounding-circuit','blast-dampeners','ballast-plating'].includes(x.id)).map(x=>({name:x.name,cost:x.cost,desc:x.description,href:`/armor?mod=${x.id}`})),{name:lodging.name,cost:lodging.cost,desc:`${lodging.slots} Speeder Module Slots. ${lodging.description}`,href:"/speeders#speeder-module-deployable-lodging"}].map(x=><tr key={x.href}><th scope="row"><Link href={x.href} className="text-primary underline">{x.name}</Link></th><td className="whitespace-nowrap">{x.cost?.toLocaleString()} cr</td><td><InlineRuleText context="environmental" text={x.desc}/></td></tr>)}</tbody></table></div></section>
 </main>;
}
