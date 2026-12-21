import { Link } from 'wouter';
import { factionsInContext, factionType, readFactions, type FactionContext, type FactionLibrary, type PlaceKind } from '@/lib/factionTracker';

export function FactionPresencePanel({kind,id,sectorId,library,warning}:{kind:PlaceKind;id:string;sectorId?:string;library?:FactionLibrary;warning?:string}){
 const loaded=library?{library,warning:warning??''}:readFactions();
 const context:FactionContext=kind==='planet'?{planetId:id,sectorId}:{sectorId:id};
 const matches=factionsInContext(loaded.library,context);
 const target='?'+kind+'='+encodeURIComponent(id);
 return <section className="bb-panel">
  <div className="sector-heading"><h2>Tracked factions</h2><Link className="sector-btn sector-primary" href={'/faction-tracker'+target}>Assign faction here</Link></div>
  {loaded.warning&&<p className="sector-notice" role="status">{loaded.warning}</p>}
  {matches.length?<div className="sector-grid">{matches.map(({faction:f,presences})=><div key={f.id} className="sector-card" style={{cursor:'default'}}>
   <Link className="sector-card-title text-primary hover:underline" href={'/faction-tracker?faction='+encodeURIComponent(f.id)+target.replace('?','&')}>{f.name||'Unnamed faction'}</Link>
   <p className="sector-meta">{factionType(f)} · {f.power} power{!f.known?' · GM-only':''}</p>
   <div className="sector-chips">{presences.map(p=><span className="sector-tag" key={p.kind+':'+p.placeId}>{p.level} · {kind==='planet'&&p.kind==='sector'?'Regional':'Local'}{!p.known?' (GM-only)':''}</span>)}</div>
   <p className="sector-controller">Party: <strong>{f.partyDisposition}</strong>{!f.partyKnown?' (GM-only)':''}</p>
   {presences.some(p=>p.notes)&&<p className="sector-meta whitespace-pre-wrap">{presences.map(p=>p.notes).filter(Boolean).join('\n')}</p>}
  </div>)}</div>:<p className="sector-meta">No factions assigned{kind==='planet'?' to this planet or its region':' to this region'}.</p>}
  {kind==='planet'&&matches.some(m=>m.presences.some(p=>p.kind==='sector'))&&<p className="sector-meta mt-2">Regional presence indicates influence in the surrounding sector, not necessarily an established local presence.</p>}
 </section>;
}
