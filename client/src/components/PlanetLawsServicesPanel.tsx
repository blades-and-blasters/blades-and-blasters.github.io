import { useState } from 'react';
import type { Planet } from '@/lib/planetGenerator';
import type { Sector } from '@/lib/sectorTracker';
import { factionsInContext, type FactionLibrary } from '@/lib/factionTracker';
import { legalEnvironments, legalDescriptions, regulationStatuses, serviceCategories, serviceQualities, serviceAvailability, generatePlanetLaws, generatePlanetFacilities, newFacility, newSpecialLaw, type PlanetLaws, type PlanetFacility } from '@/lib/planetLawsServices';

function Field({label,value,onChange,long=false}:{label:string;value:string;onChange:(v:string)=>void;long?:boolean}){
 return <label className="sector-field">{label}{long?<textarea className="bb-input" rows={2} maxLength={20000} value={value} onChange={e=>onChange(e.target.value)}/>:<input className="bb-input" maxLength={200} value={value} onChange={e=>onChange(e.target.value)}/>}</label>;
}
function Choice<T extends string>({label,value,options,onChange}:{label:string;value:T;options:readonly T[];onChange:(v:T)=>void}){
 return <label className="sector-field">{label}<select className="bb-input" value={value} onChange={e=>onChange(e.target.value as T)}>{options.map(v=><option key={v}>{v}</option>)}</select></label>;
}
function Check({label,checked,onChange}:{label:string;checked:boolean;onChange:(v:boolean)=>void}){
 return <label className="sector-check"><input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)}/>{label}</label>;
}
export function PlanetLawsServicesPanel({planet:p,sector,factions,edit}:{planet:Planet;sector?:Sector;factions:FactionLibrary;edit:(patch:Partial<Planet>)=>void}){
 const [serviceFilter,setServiceFilter]=useState('All facilities');
 const [lawFilter,setLawFilter]=useState('');
 const l=p.laws,facilities=p.facilities;
 if(!l||!facilities)return <section className="bb-panel"><p role="status" className="sector-meta">Preparing local laws and services…</p></section>;
 const editLaws=(patch:Partial<PlanetLaws>)=>edit({laws:{...l,...patch}});
 const editFacility=(id:string,patch:Partial<PlanetFacility>)=>edit({facilities:facilities.map(x=>x.id===id?{...x,...patch}:x)});
 const owners=factionsInContext(factions,{planetId:p.id,sectorId:p.sectorId}).map(x=>x.faction);
 const visibleFacilities=facilities.filter(x=>serviceFilter==='All facilities'||x.category===serviceFilter);
 return <>
 <section className="bb-panel">
  <div className="sector-heading"><h2>Local laws</h2><button className="sector-btn" onClick={()=>{if(window.confirm('Replace the entire legal profile, including custom laws and notes? Facilities will remain unchanged.'))edit({laws:generatePlanetLaws(p,sector)});}}>Regenerate laws</button></div>
  <p className="sector-meta">Presets use world type, population, security, local circumstances and sector politics. Changes to the world do not overwrite your chosen laws. Enforcement, penalties and exceptions remain the GM’s responsibility.</p>
  <div className="sector-form"><Choice label="Legal environment & enforcement" options={legalEnvironments} value={l.environment} onChange={environment=>editLaws({environment})}/><Field label="GM-only legal notes" value={l.notes} long onChange={notes=>editLaws({notes})}/></div>
  <p className="text-sm">{legalDescriptions[l.environment]}</p><div className="sector-actions"><Check label="Legal environment known to players" checked={l.public} onChange={v=>editLaws({public:v})}/></div>
  <div className="sector-heading"><h3 className="font-semibold">Regulations ({l.regulations.length})</h3><label className="sector-field">Filter regulations<input className="bb-input" value={lawFilter} onChange={e=>setLawFilter(e.target.value)} placeholder="Weapon, customs, salvage…"/></label></div>
  {l.regulations.filter(x=>(x.category+' '+x.status).toLowerCase().includes(lawFilter.toLowerCase())).map(x=>{
   const patch=(v:Partial<typeof x>)=>editLaws({regulations:l.regulations.map(y=>y.category===x.category?{...y,...v}:y)});
   return <details className="sector-event" key={x.category}><summary>{x.category}<span className="sector-tag">{x.status}</span><span className="sector-meta">{x.public?'Player-known':'GM-only'}</span></summary><div className="sector-event-body"><div className="sector-form"><Choice label="Legal status" options={regulationStatuses} value={x.status} onChange={status=>patch({status})}/><Field label="Rule details (shared if player-known)" value={x.detail} long onChange={detail=>patch({detail})}/><Field label="GM-only notes / penalties" value={x.notes} long onChange={notes=>patch({notes})}/></div><Check label="Player-known" checked={x.public} onChange={v=>patch({public:v})}/></div></details>;
  })}
  <div className="sector-heading mt-4"><h3 className="font-semibold">Special local laws</h3><button className="sector-btn" disabled={l.special.length>=100} onClick={()=>editLaws({special:[...l.special,newSpecialLaw()]})}>Add law</button></div>
  {!l.special.length&&<p className="sector-meta">No additional local laws recorded.</p>}
  {l.special.map(x=>{
   const patch=(v:Partial<typeof x>)=>editLaws({special:l.special.map(y=>y.id===x.id?{...y,...v}:y)});
   return <details className="sector-event" key={x.id}><summary>{x.name||'Unnamed law'}<span className="sector-meta">{x.public?'Player-known':'GM-only'}</span></summary><div className="sector-event-body"><div className="sector-form"><Field label="Law name" value={x.name} onChange={name=>patch({name})}/><Field label="Description (shared if player-known)" value={x.description} long onChange={description=>patch({description})}/><Field label="GM-only notes / penalties" value={x.notes} long onChange={notes=>patch({notes})}/></div><div className="sector-actions"><Check label="Player-known" checked={x.public} onChange={v=>patch({public:v})}/><button className="sector-btn" onClick={()=>editLaws({special:l.special.filter(y=>y.id!==x.id)})}>Remove law</button></div></div></details>;
  })}
  <p className="sector-meta mt-3">Potential consequences include warnings, fines, confiscation, refusal of service, detention or faction involvement. No automatic penalties or new rules are imposed.</p>
 </section>
 <section className="bb-panel">
  <div className="sector-heading"><h2>Local services ({facilities.length})</h2><div className="sector-actions"><button className="sector-btn" onClick={()=>{if(window.confirm('Replace all facilities, including custom facilities and notes? Local laws will remain unchanged.'))edit({facilities:generatePlanetFacilities(p,l,sector)});}}>Regenerate services</button><button className="sector-btn sector-primary" disabled={facilities.length>=100} onClick={()=>{edit({facilities:[...facilities,newFacility()]});setServiceFilter('All facilities');}}>Add facility</button></div></div>
  <p className="sector-meta">A facility is a lead for the party, not a guarantee that a service can be purchased. Quality describes its capabilities; availability describes access. The GM determines costs, timing, supplies, repairs and outcomes.</p>
  <div className="sector-actions"><Choice label="Filter services" options={['All facilities',...serviceCategories]} value={serviceFilter} onChange={setServiceFilter}/></div>
  {!visibleFacilities.length&&<p className="sector-meta">No matching facilities recorded.</p>}
  {visibleFacilities.map(x=>{
   const patch=(v:Partial<PlanetFacility>)=>editFacility(x.id,v);
   return <details className="sector-event" key={x.id}><summary>{x.name||'Unnamed facility'}<span className="sector-tag">{x.category}</span><span className="sector-tag">{x.quality} · {x.availability}</span><span className="sector-meta">{x.location} · {x.public?'Player-known':'GM-only'}</span></summary><div className="sector-event-body"><div className="sector-form"><Field label="Facility name" value={x.name} onChange={name=>patch({name})}/><Field label="Settlement / location" value={x.location} onChange={location=>patch({location})}/><Choice label="Service category" options={serviceCategories} value={x.category} onChange={category=>patch({category})}/><Choice label="Quality" options={serviceQualities} value={x.quality} onChange={quality=>patch({quality})}/><Choice label="Availability" options={serviceAvailability} value={x.availability} onChange={availability=>patch({availability})}/><Field label="Owner / faction (GM-only)" value={x.owner} onChange={owner=>patch({owner})}/>{owners.length>0&&<label className="sector-field">Use a faction operating here<select className="bb-input" value="" onChange={e=>{if(e.target.value)patch({owner:e.target.value});}}><option value="">Select a faction…</option>{owners.map(f=><option key={f.id} value={f.name}>{f.name}</option>)}</select></label>}<Field label="Specialties (shared if player-known)" value={x.specialties} long onChange={specialties=>patch({specialties})}/><Field label="Access requirements (shared if player-known)" value={x.requirements} long onChange={requirements=>patch({requirements})}/><Field label="GM-only notes" value={x.notes} long onChange={notes=>patch({notes})}/></div><div className="sector-actions"><Check label="Player-known" checked={x.public} onChange={v=>patch({public:v})}/><button className="sector-btn" onClick={()=>edit({facilities:facilities.filter(y=>y.id!==x.id)})}>Remove facility</button></div></div></details>;
  })}
 </section>
 </>;
}
