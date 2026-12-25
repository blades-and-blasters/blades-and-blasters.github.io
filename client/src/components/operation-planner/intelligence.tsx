import { Btn, Field } from './fields';
import { fields, type Operation, type RecordItem, type SharedIntelligence } from '@/lib/operationPlanner';

export function IntelligenceRewards({op,encounter,edit,create,grant,jump}:{op:Operation;encounter:RecordItem;edit:(p:Partial<RecordItem>)=>void;create:()=>void;grant:(id:string)=>void;jump:(id:string)=>void}) {
  const ids=encounter.informationRewards??[];
  const linked=op.records.dossier.filter(r=>ids.includes(r.id));
  return <section className="op-subpanel op-intelligence-rewards">
    <div className="op-actions"><h3 className="bb-section-title op-grow">Information rewards ({linked.length})</h3><Btn onClick={create}>+ New dossier entry</Btn></div>
    <p className="op-muted">Link intelligence this encounter can yield. Award individual entries only when the party actually obtains them. Resolving the encounter does not reveal anything automatically.</p>
    <select className="bb-input" aria-label="Link an information reward" value="" onChange={e=>{if(e.target.value)edit({informationRewards:[...ids,e.target.value]});}}>
      <option value="">Link existing dossier entry…</option>
      {op.records.dossier.filter(r=>!ids.includes(r.id)).map(r=><option key={r.id} value={r.id}>{r.name}</option>)}
    </select>
    {linked.map(r=>{
      const discovered=r.data.visibility==='Discovered';
      return <div className="op-intel-row" key={r.id}>
        <div className="op-grow"><button type="button" className="op-intel-link" onClick={()=>jump(r.id)}>{r.name}</button><small className="op-muted">{r.data.intelType||'Information'} · {discovered?'Discovered':r.playerText.trim()?'Undiscovered':'Undiscovered — player text not written'}</small></div>
        <div className="op-actions"><Btn primary disabled={discovered||!r.playerText.trim()} onClick={()=>grant(r.id)}>{discovered?'Already discovered':'Award information'}</Btn><Btn onClick={()=>edit({informationRewards:ids.filter(id=>id!==r.id)})}>Unlink</Btn></div>
      </div>;
    })}
  </section>;
}

export function DossierFields({r,op,edit,jump}:{r:RecordItem;op:Operation;edit:(p:Partial<RecordItem>)=>void;jump:(id:string)=>void}) {
  const patch=(key:string,value:string)=>edit({data:{...r.data,[key]:value}});
  const sources=op.records.encounters.filter(e=>e.informationRewards?.includes(r.id));
  const discovered=r.data.visibility==='Discovered';
  return <>
    <div className="op-grid">
      {fields.dossier.filter(([key])=>['intelType','source','reliability'].includes(key)).map(([key,label,options])=><Field key={key} label={label} value={r.data[key]??''} options={options} multi={!options} change={v=>patch(key,v)}/>)}
    </div>
    <Field label="Private truth / context" multi value={r.description} change={description=>edit({description})}/>
    <Field label="Private GM notes" multi value={r.notes} change={notes=>edit({notes})}/>
    {sources.length>0&&<div className="op-actions"><small>Information reward from:</small>{sources.map(e=><Btn key={e.id} onClick={()=>jump(e.id)}>{e.name}</Btn>)}</div>}
    <section className="op-subpanel op-player-intel">
      <div className="op-actions"><h3 className="bb-section-title op-grow">Player-facing information</h3><span className={discovered?'op-intel-discovered':'op-muted'}>{discovered?'Discovered':'Undiscovered'}</span><Btn primary={!discovered} disabled={!discovered&&!r.playerText.trim()} onClick={()=>patch('visibility',discovered?'Undiscovered':'Discovered')}>{discovered?'Mark undiscovered':'Reveal to party'}</Btn></div>
      <p className="op-muted">Only the fields in this section enter the dossier sheet, and only when discovered. Use the assessment to describe what the party believes, even if it is mistaken.</p>
      <Field label="Player-facing title" value={r.data.publicTitle??''} change={v=>patch('publicTitle',v)} placeholder="What the party calls this information"/>
      <Field label="Information obtained" multi value={r.playerText} change={playerText=>edit({playerText})} placeholder="The actual clue, evidence, rumor or actionable information to share"/>
      <div className="op-grid"><Field label="Player-facing source (optional)" value={r.data.publicSource??''} change={v=>patch('publicSource',v)}/><Field label="Player-facing assessment (optional)" value={r.data.publicAssessment??''} change={v=>patch('publicAssessment',v)} placeholder="e.g. Unverified rumor"/></div>
      {discovered&&!r.playerText.trim()&&<p className="op-warning">Write the player-facing information before exporting this entry.</p>}
    </section>
  </>;
}

export function DossierSheet({entries}:{entries:readonly SharedIntelligence[]}) {
  return <div className="op-dossier-sheet">
    <h1>Intelligence dossier</h1>
    {!entries.length&&<p>No information has been shared yet.</p>}
    {entries.map((entry,i)=><section key={i} className="op-dossier-entry">
      <h2>{entry.title}</h2><p>{entry.text}</p>
      {entry.source&&<p><strong>Source:</strong> {entry.source}</p>}
      {entry.assessment&&<p><strong>Assessment:</strong> {entry.assessment}</p>}
    </section>)}
  </div>;
}
