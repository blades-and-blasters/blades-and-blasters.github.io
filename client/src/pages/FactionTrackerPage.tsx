import { useEffect,useRef,useState } from 'react';
import { Link,useSearch } from 'wouter';
import { PageHeader } from '@/components/SitePrimitives';
import { loadTracker } from '@/lib/sectorTracker';
import { loadPlanets } from '@/lib/planetGenerator';
import { readFactions,saveFactions,parseFactions,newFaction,assignPresence,removeFaction,factionText,factionType,presenceKey,factionTypes,powerLevels,presenceLevels,partyDispositions,relationshipTypes,type Faction,type FactionPresence,type FactionRelationship,type FactionPlace,type FactionLibrary } from '@/lib/factionTracker';
import './sector-tracker.css';

function Field({label,value,onChange,long=false}:{label:string;value:string;onChange:(s:string)=>void;long?:boolean}){
 return <label className="sector-field">{label}{long?<textarea className="bb-input" rows={3} maxLength={20000} value={value} onChange={e=>onChange(e.target.value)}/>:<input className="bb-input" maxLength={200} value={value} onChange={e=>onChange(e.target.value)}/>}</label>;
}
function Choice<T extends string>({label,options,value,onChange}:{label:string;options:readonly T[];value:T;onChange:(v:T)=>void}){
 return <label className="sector-field">{label}<select className="bb-input" value={value} onChange={e=>onChange(e.target.value as T)}>{options.map(v=><option key={v}>{v}</option>)}</select></label>;
}
function Check({label,checked,onChange}:{label:string;checked:boolean;onChange:(v:boolean)=>void}){
 return <label className="sector-check"><input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)}/>{label}</label>;
}
type LocatedPlace=FactionPlace & {sectorId?:string};
function readPlaces():{places:LocatedPlace[];warning:string}{
 try{
  const s=loadTracker(window.localStorage),p=loadPlanets(window.localStorage);
  return {places:[...(s.warning?[]:s.tracker.sectors.map(q=>({kind:'sector' as const,id:q.id,name:q.name,known:q.public}))),...(p.warning?[]:p.library.planets.map(q=>({kind:'planet' as const,id:q.id,name:q.name,known:true,sectorId:q.sectorId})))],warning:[s.warning?'Sector tracker unavailable.':'',p.warning?'Planet library unavailable.':''].filter(Boolean).join(' ')};
 }catch{return {places:[],warning:'Planet and sector libraries are unavailable.'};}
}
const placeKey=(p:FactionPlace)=>p.kind+':'+p.id;
const UNASSIGNED='unassigned-planets';
function territoryGroup(place:LocatedPlace,sectors:readonly LocatedPlace[]):string{
 if(place.kind==='sector')return placeKey(place);
 return sectors.some(s=>s.id===place.sectorId)?'sector:'+place.sectorId:UNASSIGNED;
}
function territorySelection(place:LocatedPlace|undefined,sectors:readonly LocatedPlace[]){
 return {sector:place?territoryGroup(place,sectors):'',planet:place?.kind==='planet'?place.id:''};
}
function planetsInGroup(places:readonly LocatedPlace[],sectors:readonly LocatedPlace[],group:string){
 return group?places.filter(p=>p.kind==='planet'&&territoryGroup(p,sectors)===group):[];
}

function download(name:string,content:string,type:string){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export default function FactionTrackerPage(){
 const search=new URLSearchParams(useSearch()),requested=search.get('faction')??'',requestedPlace=search.get('planet')?'planet:'+search.get('planet'):search.get('sector')?'sector:'+search.get('sector'):'';
 const [initial]=useState(readFactions),[placesInfo]=useState(readPlaces);
 const places=placesInfo.places,sectors=places.filter(p=>p.kind==='sector');
 const contextPlace=places.find(p=>placeKey(p)===requestedPlace);
 const [lib,setLib]=useState<FactionLibrary>(()=>({...initial.library,activeId:initial.library.factions.some(f=>f.id===requested)?requested:initial.library.activeId}));
 const [paused,setPaused]=useState(!!initial.warning),[message,setMessage]=useState(initial.warning),[filter,setFilter]=useState(''),[copyText,setCopyText]=useState('');
 const [selection,setSelection]=useState(()=>territorySelection(contextPlace,sectors)),[level,setLevel]=useState<FactionPresence['level']>('Established'),[relationId,setRelationId]=useState('');
 const file=useRef<HTMLInputElement>(null),latest=useRef(lib);latest.current=lib;
 const f=lib.factions.find(x=>x.id===lib.activeId);
 const availablePlanets=planetsInGroup(places,sectors,selection.sector);
 const hasUnassigned=planetsInGroup(places,sectors,UNASSIGNED).length>0;
 const selectedPlace=selection.planet?availablePlanets.find(p=>p.id===selection.planet):sectors.find(p=>placeKey(p)===selection.sector);
 useEffect(()=>{if(requested&&latest.current.factions.some(q=>q.id===requested))setLib(old=>({...old,activeId:requested}));},[requested]);
 useEffect(()=>{if(requestedPlace)setSelection(territorySelection(contextPlace,sectors));},[requestedPlace]);
 useEffect(()=>{if(paused)return;try{if(saveFactions(window.localStorage,lib))return;}catch{}setPaused(true);setMessage('Local saving failed. Export a GM backup before leaving.');},[lib,paused]);
 const edit=(patch:Partial<Faction>)=>{if(f)setLib(old=>({...old,factions:old.factions.map(q=>q.id===f.id?{...q,...patch}:q)}));};
 const add=()=>{if(lib.factions.length>=200){setMessage('Library limit: 200 factions.');return;}let next=newFaction();if(contextPlace)next=assignPresence(next,contextPlace,level);setLib(old=>({...old,factions:[...old.factions,next],activeId:next.id}));setFilter('');setRelationId('');setCopyText('');};
 const assign=()=>{if(f&&selectedPlace)edit({presences:assignPresence(f,selectedPlace,level).presences});};
 const changePresence=(p:FactionPresence,patch:Partial<FactionPresence>)=>{if(f)edit({presences:f.presences.map(q=>presenceKey(q)===presenceKey(p)?{...q,...patch}:q)});};
 const changeRelation=(r:FactionRelationship,patch:Partial<FactionRelationship>)=>{if(f)edit({relationships:f.relationships.map(q=>q.factionId===r.factionId?{...q,...patch}:q)});};
 const copy=async(player:boolean)=>{const body=factionText(lib,places,player);try{await navigator.clipboard.writeText(body);setCopyText('');setMessage(player?'Player faction briefing copied.':'GM faction tracker copied.');}catch{setCopyText(body);setMessage('Clipboard unavailable; copy the text below.');}};
 const importBackup=async(file:File)=>{try{if(file.size>10_000_000)throw Error('Backup exceeds 10 MB.');const next=parseFactions(JSON.parse(await file.text()));if(window.confirm('Replace the current faction library with this backup? Export the current library first if needed.')){setLib(next);setPaused(false);setMessage('Faction backup imported.');setRelationId('');}}catch(e){setMessage(e instanceof Error?e.message:'Import failed.');}};
 const results=lib.factions.filter(q=>[q.name,factionType(q),q.power,q.partyDisposition,...q.presences.map(p=>places.find(x=>placeKey(x)===presenceKey(p))?.name??p.placeName)].join(' ').toLowerCase().includes(filter.trim().toLowerCase()));
 const alreadyPresent=!!f&&!!selectedPlace&&f.presences.some(p=>presenceKey(p)===placeKey(selectedPlace));
 const related=lib.factions.filter(q=>q.id!==f?.id&&!f?.relationships.some(r=>r.factionId===q.id));
 return <div className="p-4 sm:p-6 lg:p-8 max-w-7xl sector-page">
 <PageHeader eyebrow="GM Tools" title="Faction Tracker" description="Track organizations, their ambitions, territory, and relationships with the party. Place factions in multiple sectors and planets; update their status as the campaign develops."/>
 <section className="bb-panel">
 <div className="sector-heading"><h2>Faction library ({lib.factions.length})</h2><div className="sector-actions"><button className="sector-btn sector-primary" onClick={add} disabled={lib.factions.length>=200}>{contextPlace?'New faction in '+contextPlace.name:'New faction'}</button><button className="sector-btn" onClick={()=>download('bb-factions.json',JSON.stringify(lib,null,2),'application/json')}>Export GM backup</button><button className="sector-btn" onClick={()=>file.current?.click()}>Import backup</button><input type="file" ref={file} accept=".json,application/json" hidden onChange={e=>{if(e.target.files?.[0])void importBackup(e.target.files[0]);e.target.value='';}}/></div></div>
 {contextPlace&&<p className="sector-notice">Assigning to {contextPlace.name}. Select an existing faction or create a new one here.</p>}
 {requestedPlace&&!contextPlace&&<p className="sector-notice">The linked location is unavailable. Restore or reassign it in the relevant tracker.</p>}
 {requested&&!lib.factions.some(q=>q.id===requested)&&<p className="sector-notice">The linked faction is not in this library.</p>}
 <label className="sector-field">Filter factions<input className="bb-input" placeholder="Name, power, territory or party relationship" value={filter} onChange={e=>setFilter(e.target.value)}/></label>
 <div className="sector-grid mt-3">{results.map(q=><button className={'sector-card '+(q.id===f?.id?'sector-selected':'')} key={q.id} aria-pressed={q.id===f?.id} onClick={()=>{setLib(old=>({...old,activeId:q.id}));setCopyText('');setRelationId('');}}><span className="sector-card-title">{q.name||'Unnamed faction'}</span><span className="sector-controller">{factionType(q)} · {q.power} power</span><span className="sector-tags"><span className="sector-tag">Party: {q.partyDisposition}{!q.partyKnown?' (GM-only)':''}</span><span className="sector-tag">{q.presences.length} locations</span>{!q.known&&<span className="sector-tag">GM-only</span>}</span></button>)}</div>
 {!results.length&&<p className="sector-meta mt-2">{lib.factions.length?'No matching factions.':'Create a faction to begin.'}</p>}
 <div className="sector-actions"><button className="sector-btn" onClick={()=>void copy(false)}>Copy GM tracker</button><button className="sector-btn" onClick={()=>void copy(true)}>Copy player briefing</button><Link className="sector-btn" href="/galactic-sector-tracker">Sector Tracker</Link><Link className="sector-btn" href="/planet-generator">Planet Generator</Link></div>
 <p className="sector-meta">Saved in this browser. Back up factions, sectors and planets separately. No automatic changes to influence or relationships.</p>
 {message&&<p role="status" className="sector-notice">{message}</p>}{paused&&<button className="sector-btn" onClick={()=>{if(window.confirm('Replace stored faction data with this library?')){setPaused(false);setMessage('Saving enabled.');}}}>Enable saving / replace stored data</button>}{copyText&&<textarea aria-label="Copyable faction briefing" className="bb-input w-full" rows={8} readOnly value={copyText}/>}
 </section>
 {f&&<article className="sector-detail">
 <section className="bb-panel"><div className="sector-heading"><div><h2>{f.name||'Unnamed faction'}</h2><p className="sector-meta">{factionType(f)} · {f.power} power</p></div><button className="sector-btn" onClick={()=>{if(window.confirm('Delete '+f.name+'? Its presence and links from other factions will be removed. Existing operations retain their snapshots.')){setLib(old=>removeFaction(old,f.id));setRelationId('');setCopyText('');}}}>Delete faction</button></div>
 <div className="sector-form"><Field label="Faction name" value={f.name} onChange={name=>edit({name})}/><Choice label="Faction type" options={factionTypes} value={f.type} onChange={type=>edit({type})}/>{f.type==='Other'&&<Field label="Custom type" value={f.customType} onChange={customType=>edit({customType})}/>}<Choice label="Overall power" options={powerLevels} value={f.power} onChange={power=>edit({power})}/></div>
 <Check label="Faction known to players" checked={f.known} onChange={known=>edit({known})}/>
 <div className="sector-form"><Field label="Public information" value={f.publicInfo} onChange={publicInfo=>edit({publicInfo})} long/><Field label="Leadership and organizational structure" value={f.leadership} onChange={leadership=>edit({leadership})} long/><Field label="Modus operandi" value={f.methods} onChange={methods=>edit({methods})} long/><Field label="Motivations and objectives" value={f.motivations} onChange={motivations=>edit({motivations})} long/><Field label="Assets and resources" value={f.assets} onChange={assets=>edit({assets})} long/><Field label="Current activities" value={f.activities} onChange={activities=>edit({activities})} long/><Field label="GM-only secrets / notes" value={f.secrets} onChange={secrets=>edit({secrets})} long/></div>
 <p className="sector-meta">Player exports include only known factions, their public information, confirmed territorial presence and disclosed party disposition. All other fields are GM-only.</p>
 </section>
 <section className="bb-panel"><h2>Relationship with the party</h2><div className="sector-form"><Choice label="Current disposition" options={partyDispositions} value={f.partyDisposition} onChange={partyDisposition=>edit({partyDisposition})}/><Field label="Past dealings, favors, debts and grievances (GM-only)" value={f.partyNotes} onChange={partyNotes=>edit({partyNotes})} long/></div><Check label="Party knows the faction's true disposition" checked={f.partyKnown} onChange={partyKnown=>edit({partyKnown})}/></section>
 <section className="bb-panel"><div className="sector-heading"><h2>Territorial presence</h2></div>
 {placesInfo.warning&&<p className="sector-notice">{placesInfo.warning} Existing assignments are preserved.</p>}
 <p className="sector-meta">A faction's overall power is separate from its level of influence at each location. Covert means secret activity; Controlling means effectively governing. Other levels range from limited presence to permanent infrastructure and significant local influence. Deleted or merged locations retain their old assignments until explicitly removed or reassigned.</p>
 <div className="sector-form">
 <label className="sector-field">Sector<select aria-label="Assignment sector" className="bb-input" value={selection.sector} onChange={e=>setSelection({sector:e.target.value,planet:''})}><option value="">Select sector…</option>{sectors.map(p=><option key={placeKey(p)} value={placeKey(p)}>{p.name}</option>)}{hasUnassigned&&<option value={UNASSIGNED}>Unassigned planets / unavailable sector</option>}</select></label>
 {selection.sector&&<label className="sector-field">{selection.sector===UNASSIGNED?'Planet':'Planet (optional)'}<select aria-label="Assignment planet" className="bb-input" value={selection.planet} onChange={e=>setSelection(old=>({...old,planet:e.target.value}))}><option value="">{selection.sector===UNASSIGNED?'Select planet…':'Entire sector (no specific planet)'}</option>{availablePlanets.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>{!availablePlanets.length&&<span className="sector-meta">No saved planets in this sector.</span>}</label>}
 <Choice label="Presence level" options={presenceLevels} value={level} onChange={setLevel}/></div>
 <button className="sector-btn sector-primary" disabled={!selectedPlace||alreadyPresent||f.presences.length>=300} onClick={assign}>{alreadyPresent?'Already assigned':'Assign presence'}</button>
 {f.presences.map(p=>{const found=places.find(x=>placeKey(x)===presenceKey(p));return <details className="sector-event" key={presenceKey(p)} open={p.kind+':'+p.placeId===requestedPlace||undefined}><summary>{found?.name??p.placeName+' (unavailable)'} <span className="sector-tag">{p.kind} · {p.level}</span><span className="sector-meta">{p.known?'Player-known':'GM-only'}</span></summary><div className="sector-event-body"><div className="sector-form"><Choice label="Local influence" options={presenceLevels} value={p.level} onChange={level=>changePresence(p,{level})}/><Field label="Local activities and assets (GM-only)" value={p.notes} onChange={notes=>changePresence(p,{notes})} long/></div><div className="sector-actions"><Check label="Presence known to players" checked={p.known} onChange={known=>changePresence(p,{known})}/>{found&&<Link className="sector-btn" href={p.kind==='planet'?'/planet-generator?planet='+encodeURIComponent(p.placeId):'/galactic-sector-tracker?sector='+encodeURIComponent(p.placeId)}>Open {p.kind}</Link>}<button className="sector-btn" onClick={()=>edit({presences:f.presences.filter(q=>presenceKey(q)!==presenceKey(p))})}>Remove assignment</button></div></div></details>;})}
 {!f.presences.length&&<p className="sector-meta mt-2">No assigned territories.</p>}
 </section>
 <section className="bb-panel"><h2>Other faction relationships</h2><p className="sector-meta">Relationships are the selected faction's perspective and do not automatically change the other faction's opinion.</p><div className="sector-actions"><select aria-label="Other faction" className="bb-input" value={relationId} onChange={e=>setRelationId(e.target.value)}><option value="">Select a faction…</option>{related.map(q=><option key={q.id} value={q.id}>{q.name}</option>)}</select><button className="sector-btn" disabled={!related.some(q=>q.id===relationId)} onClick={()=>{edit({relationships:[...f.relationships,{factionId:relationId,type:'Neutral',notes:''}]});setRelationId('');}}>Add relationship</button></div>
 {f.relationships.map(r=><details className="sector-event" key={r.factionId}><summary>{lib.factions.find(q=>q.id===r.factionId)?.name??'Unavailable faction'} <span className="sector-tag">{r.type}</span></summary><div className="sector-event-body"><div className="sector-form"><Choice label="Relationship" value={r.type} options={relationshipTypes} onChange={type=>changeRelation(r,{type})}/><Field label="Relationship details (GM-only)" value={r.notes} long onChange={notes=>changeRelation(r,{notes})}/></div><div className="sector-actions"><Link className="sector-btn" href={'/faction-tracker?faction='+encodeURIComponent(r.factionId)}>Open faction</Link><button className="sector-btn" onClick={()=>edit({relationships:f.relationships.filter(q=>q.factionId!==r.factionId)})}>Remove relationship</button></div></div></details>)}
 </section>
 </article>}
 </div>;
}
