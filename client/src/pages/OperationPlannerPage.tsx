import { useEffect, useRef, useState } from 'react';
import { Link,useSearch } from 'wouter';
import { readFactions,contextualFactionRecords,factionRecord } from '@/lib/factionTracker';
import { loadPlanets, operationOnPlanet } from '@/lib/planetGenerator';
import { loadTracker, operationSectorContext } from '@/lib/sectorTracker';
import { STORAGE_KEY, operationTypes, recordKinds, kindLabels, singular, uid, makeOperation, makeRecord, makeClock, recordsOf, removeRecord, removeClock, applyEffect, parseLibrary, duplicateOperation, duplicateRecord, playerExport, gmExport, playerDossier, sharedIntelligence, grantInformation, addInformationReward, exampleOperation, type Operation, type Library, type Kind, type RecordItem, type Clock, type ClockEffect } from '@/lib/operationPlanner';
import { type ClockPanelMode, CLOCK_PANEL_KEY, initialClockPanelMode, initialLibrary, download, filename } from '@/lib/operationPlannerPersistence';
import { clockColors, Dial, ClockCard } from '@/components/operation-planner/clocks';
import { Btn, Field, Tags } from '@/components/operation-planner/fields';
import { RecordEditor } from '@/components/operation-planner/records';
import { DossierSheet } from '@/components/operation-planner/intelligence';
import { ExportDialog } from '@/components/operation-planner/ExportDialog';
import { walkthroughOperation } from '@/lib/operationPlannerWalkthrough';
import './operation-planner.css';

type Tab = 'overview' | Kind | 'clocks';

const tabs: [
    Tab,
    string
][] = [['overview', 'Overview'], ['objectives', 'Objectives'], ['encounters', 'Encounters & Opportunities'], ['locations', 'Locations'], ['npcs', 'NPCs'], ['factions', 'Factions'], ['clocks', 'Clocks'], ['events', 'Events & Complications'], ['rewards', 'Rewards & Consequences'], ['dossier','Intelligence Dossier']];

export default function OperationPlannerPage() {
    const search = new URLSearchParams(useSearch()), sectorId=search.get('sector'), planetId=search.get('planet');
    const requestedPlanet=planetId?(()=>{try{const loaded=loadPlanets(window.localStorage);return loaded.warning?undefined:loaded.library.planets.find(p=>p.id===planetId);}catch{return undefined;}})():undefined;
    const sectorTracker = sectorId||planetId ? (()=>{try{const loaded=loadTracker(window.localStorage);return loaded.warning?undefined:loaded.tracker;}catch{return undefined;}})() : undefined;
    const requestedSector = sectorTracker?.sectors.find(s=>s.id===sectorId);
    const factionLibrary=readFactions();
    const [factionId,setFactionId]=useState('');
    const [initial] = useState(initialLibrary);
    const [lib, setLib] = useState(initial.library);
    const [warning, setWarning] = useState(initial.warning);
    const [dirty, setDirty] = useState(initial.needsSave);
    const [saveStatus, setSaveStatus] = useState(initial.library.operations.length ? 'Loaded local operations' : 'Local only');
    const [tab, setTab] = useState<Tab>(search.get('tab')==='dossier'?'dossier':'overview');
    const [clockPanelMode, setClockPanelMode] = useState<ClockPanelMode>(initialClockPanelMode);
    const [exportOpen, setExportOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState('');
    const [group, setGroup] = useState('manual');
    const [focus, setFocus] = useState('');
    const [undo, setUndo] = useState<{
        opId: string;
        clock: Clock;
    }[]>([]);
    const [selected, setSelected] = useState<Kind[]>([...recordKinds]);
    const [recordIds, setRecordIds] = useState<string[] | null>(null);
    const [mode, setMode] = useState<'gm' | 'player' | 'dossier'>('gm');
    const [dossierOperationIds,setDossierOperationIds]=useState<string[]|null>(null);
    const [includeOverview, setIncludeOverview] = useState(true);
    const [includeClocks, setIncludeClocks] = useState(true);
    const [includeStats, setIncludeStats] = useState(true);
    const [print, setPrint] = useState(false);
    const input = useRef<HTMLInputElement>(null);
    useEffect(() => { try {
        localStorage.setItem(CLOCK_PANEL_KEY, clockPanelMode);
    }
    catch { /* Display preference is optional. */ } }, [clockPanelMode]);
    const op = lib.operations.find(o => o.id === lib.activeId);
    useEffect(() => { if (!dirty)
        return; try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lib));
        setSaveStatus('Saved locally');
    }
    catch {
        setSaveStatus('Not saved — export a backup');
    } }, [lib, dirty]);
    useEffect(() => { if (focus) {
        document.getElementById(`op-${focus}`)?.scrollIntoView({ block: 'start' });
        setFocus('');
    } }, [tab, focus]);
    useEffect(() => { if (print) {
        const id = requestAnimationFrame(() => { window.print(); setPrint(false); });
        return () => cancelAnimationFrame(id);
    } }, [print]);
    const change = (fn: (old: Library) => Library) => { setDirty(true); setWarning(''); setLib(fn); };
    const update = (fn: (old: Operation) => Operation) => { if (op)
        change(old => ({ ...old, operations: old.operations.map(o => o.id === op.id ? fn(o) : o) })); };
    const patch = (p: Partial<Operation>) => update(o => ({ ...o, ...p }));
    const selectTab = (t: Tab) => { setTab(t); setExportOpen(false); setQuery(''); setFilter(''); setGroup('manual'); };
    const requestedTab=search.get('tab');
    useEffect(()=>{if(requestedTab==='dossier'){setTab('dossier');setExportOpen(false);setQuery('');setFilter('');setGroup('manual');}},[requestedTab]);
    const add = (o: Operation) => { change(old => ({ ...old, operations: [...old.operations, o], activeId: o.id })); selectTab('overview'); setUndo([]); };
    const addSectorOperation=()=>{if(!requestedSector||!sectorTracker)return;const next=makeOperation();add({...next,...operationSectorContext(sectorTracker,requestedSector),records:{...next.records,factions:contextualFactionRecords(factionLibrary.library,{sectorId:requestedSector.id,sectorKnown:requestedSector.public})}});};
    const importFile = async (f: File) => { try {
        if (f.size > 10_000_000)
            throw new Error('Import must be under 10 MB.');
        const imported = parseLibrary(JSON.parse(await f.text()));
        if (!imported.operations.length)
            throw new Error('No operations in file.');
        change(old => { const ops = imported.operations.map(o => ({ ...o, id: uid() })); return { ...old, operations: [...old.operations, ...ops], activeId: ops[0].id }; });
        selectTab('overview');
        setUndo([]);
        setWarning('Imported as new copies; existing operations preserved.');
    }
    catch (e) {
        setWarning(`Import failed: ${e instanceof Error ? e.message : 'Invalid file'}`);
    }
    finally {
        if (input.current)
            input.current.value = '';
    } };
    const jump = (id: string) => { if (!op)
        return; const r = recordsOf(op).find(x => x.record.id === id); if (r) {
        selectTab(r.kind);
        setFocus(id);
    }
    else if (op.clocks.some(c => c.id === id)) {
        selectTab('clocks');
        setFocus(id);
    } };
    const clockEdit = (id: string, p: Partial<Clock>) => update(o => ({ ...o, clocks: o.clocks.map(c => c.id === id ? { ...c, ...p } : c) }));
    const effect = (e: ClockEffect) => { if (!op)
        return; const c = op.clocks.find(x => x.id === e.clockId); if (!c)
        return; const next = applyEffect(c, e); if (next === c)
        return; setUndo(h => [...h.slice(-99), { opId: op.id, clock: c }]); clockEdit(c.id, next); };
    const undoClock = () => { if (!op)
        return; const last = [...undo].reverse().find(x => x.opId === op.id && op.clocks.some(c => c.id === x.clock.id)); if (last) {
        clockEdit(last.clock.id, { progress: Math.min(last.clock.progress, op.clocks.find(c => c.id === last.clock.id)!.segments), status: last.clock.status });
        setUndo(h => h.filter(x => x !== last));
    } };
    const addClock = (owner = '') => { const c = makeClock(owner); update(o => ({ ...o, clocks: [...o.clocks, c] })); };
    const renderClock = (c: Clock, compact = false) => op && <ClockCard key={c.id} clock={c} op={op} compact={compact} edit={p => clockEdit(c.id, p)} act={(action, delta = 0) => effect({ id: uid(), clockId: c.id, action, delta, label: '' })} del={() => { if (window.confirm(`Delete ${c.name} and its linked adjustments?`))
        update(o => removeClock(o, c.id)); }} jump={jump}/>;
    const dossierOperations=lib.operations.filter(o=>dossierOperationIds===null?o.id===op?.id:dossierOperationIds.includes(o.id));
    const dossierEntries=sharedIntelligence(dossierOperations);
    const showDossier=()=>{setMode('dossier');setDossierOperationIds(null);setExportOpen(true);};
    const createIntel=(encounterId:string)=>{const r=makeRecord('dossier');update(o=>addInformationReward(o,encounterId,r));selectTab('dossier');setFocus(r.id);};
    const exportBody = op && (exportOpen || print) ? (mode === 'gm' ? gmExport(op, selected, includeOverview, includeClocks, includeStats, recordIds) : mode==='dossier'?playerDossier(dossierOperations):playerExport(op, selected, recordIds, includeClocks)) : '';
    const recordTab = recordKinds.find(k => k === tab);
    const recordList = op && recordTab ? op.records[recordTab].filter(r => JSON.stringify(r).toLowerCase().includes(query.toLowerCase()) && (!filter || r.types.includes(filter) || r.data.status === filter || r.data.visibility === filter || r.data.intelType===filter || r.links.includes(filter) || r.informationRewards?.includes(filter) || (filter==='__information'&&!!r.informationRewards?.length) || (recordTab==='dossier'&&op.records.encounters.some(e=>e.id===filter&&e.informationRewards?.includes(r.id))))) : [];
    const grouped = recordList.slice().sort((a, b) => { if (group === 'name')
        return a.name.localeCompare(b.name); if (group === 'type')
        return (a.data.intelType || a.types[0] || '').localeCompare(b.data.intelType || b.types[0] || ''); if (group === 'location' || group === 'objective' || group === 'npc') {
        const k = group === 'location' ? 'locations' : group === 'objective' ? 'objectives' : 'npcs';
        const key = (r: RecordItem) => op?.records[k].find(x => r.links.includes(x.id))?.name ?? 'Unlinked';
        return key(a).localeCompare(key(b));
    } return 0; });
    return <div className={`bb-page op-page ${print ? 'bb-print-page' : ''}`}><div className="op-screen" hidden={print}><div className="bb-page-header"><div className="bb-kicker">GM Tools / Operational dossier</div><h1 className="bb-title">Operation Planner</h1><p className="op-muted">Prepare situations, not stories. Create objectives, opportunities and evolving circumstances; let the players determine their approach.</p></div><section className="bb-panel"><div className="op-actions"><select aria-label="Saved operation" className="bb-input op-grow" value={op?.id ?? ''} onChange={e => { change(old => ({ ...old, activeId: e.target.value })); selectTab('overview'); setUndo([]); }}><option value="">Select an operation…</option>{lib.operations.map(o => <option key={o.id} value={o.id}>{o.template ? '[Template] ' : ''}{o.name}</option>)}</select><Btn primary onClick={() => add(makeOperation())}>+ New operation</Btn>{requestedPlanet&&<Btn primary onClick={()=>add(operationOnPlanet(requestedPlanet,sectorTracker,factionLibrary.library))}>New operation on {requestedPlanet.name}</Btn>}{requestedSector&&sectorTracker&&<Btn primary onClick={addSectorOperation}>New operation in {requestedSector.name}</Btn>}<Btn onClick={() => add(exampleOperation())}>Load example</Btn><Btn onClick={() => add(walkthroughOperation())}>Load walkthrough</Btn><Btn onClick={() => input.current?.click()}>Import JSON</Btn><input ref={input} type="file" accept=".json,application/json" hidden onChange={e => { if (e.target.files?.[0])
        void importFile(e.target.files[0]); }}/><Btn disabled={!lib.operations.length} onClick={() => download('bb-operation-library.json', JSON.stringify(lib, null, 2), 'application/json')}>Backup library</Btn></div>{planetId&&!requestedPlanet&&<p className="op-warning">The linked planet is unavailable in this browser.</p>}<p className="op-muted" role="status">{saveStatus}. Data stays in this browser. Export backups before clearing site data or switching devices.</p>{warning && <p role="alert" className="op-warning">{warning}</p>}{op && <div className="op-actions"><Btn onClick={() => add(duplicateOperation(op))}>{op.template ? 'Use template' : 'Duplicate operation'}</Btn><Btn onClick={() => patch({ template: !op.template })}>{op.template ? 'Unmark template' : 'Mark as reusable template'}</Btn><Btn onClick={() => { if (window.confirm(`Delete ${op.name}? Export a backup first if needed.`)) {
        change(old => { const operations = old.operations.filter(o => o.id !== op.id); return { ...old, operations, activeId: operations[0]?.id ?? '' }; });
        setUndo([]);
        selectTab('overview');
    } }}>Delete operation</Btn></div>}</section>{!op ? <div className="bb-panel"><h2 className="bb-section-title">Begin with a situation</h2><p>Create an operation from scratch, load the editable False Flag example, or load the walkthrough for explanations of each section. No accounts, required sequence, mandatory clocks or combat tracker.</p></div> : <><div className="op-actions"><h2 className="bb-section-title op-grow">{op.name}</h2><button type="button" className="bb-primary op-export-button" onClick={() => { setRecordIds(null); setExportOpen(true); }}><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg> Export</button><Btn disabled={!undo.some(h => h.opId === op.id && op.clocks.some(c => c.id === h.clock.id))} onClick={undoClock}>Undo clock change</Btn></div><nav className="op-tabs" aria-label="Operation sections">{tabs.map(([id, label]) => <button type="button" key={id} className={`bb-secondary ${tab === id ? 'bb-selected' : ''}`} aria-current={tab === id ? 'page' : undefined} onClick={() => selectTab(id)}>{label}{recordKinds.includes(id as Kind) ? ` (${op.records[id as Kind].length})` : id === 'clocks' ? ` (${op.clocks.length})` : ''}</button>)}</nav><section className={`bb-panel op-global-clocks op-global-${clockPanelMode}`}>
  <div className="op-actions op-global-clock-heading">
    <h2 className="bb-section-title op-grow"><button type="button" className="op-clock-panel-toggle" aria-expanded={clockPanelMode !== 'minimized'} aria-controls="op-global-clock-body" onClick={() => setClockPanelMode(m => m === 'minimized' ? 'compact' : 'minimized')}><span aria-hidden="true">{clockPanelMode === 'minimized' ? '▸' : '▾'}</span> Operation-wide clocks ({op.clocks.filter(c => !c.owner).length})</button></h2>
    {clockPanelMode !== 'minimized' && <Btn onClick={() => setClockPanelMode(m => m === 'expanded' ? 'compact' : 'expanded')}>{clockPanelMode === 'expanded' ? 'Compact' : 'Expand'}</Btn>}
    <Btn onClick={() => setClockPanelMode(m => m === 'minimized' ? 'compact' : 'minimized')}>{clockPanelMode === 'minimized' ? 'Show clocks' : 'Minimize'}</Btn>
    <Btn primary onClick={() => { setClockPanelMode('expanded'); addClock(); }}>+ Clock</Btn>
  </div>
  <div id="op-global-clock-body" hidden={clockPanelMode === 'minimized' || (clockPanelMode === 'compact' && !op.clocks.some(c => !c.owner))}>
    {clockPanelMode === 'expanded' && op.clocks.some(c => !c.owner) && <div className="op-clock-grid">{op.clocks.filter(c => !c.owner).map(c => renderClock(c, true))}</div>}
    {clockPanelMode === 'compact' && op.clocks.some(c => !c.owner) && <div className="op-mini-clock-grid">{op.clocks.filter(c => !c.owner).map(c => <div className="op-mini-clock" key={c.id}><Dial clock={c}/><div className="op-mini-clock-label"><button type="button" className="op-mini-clock-name" style={{ color: clockColors[c.type] ?? clockColors.Custom }} title={`Open ${c.name} in Clocks`} onClick={() => jump(c.id)}>{c.name}</button><small>{c.progress}/{c.segments} · {c.status === 'Active' && c.progress === c.segments ? 'Completed' : c.status}</small></div><div className="op-mini-clock-controls"><button type="button" className="bb-secondary" aria-label={`Reduce ${c.name} by one`} disabled={c.status !== 'Active' || c.progress === 0} onClick={() => effect({ id: uid(), clockId: c.id, action: 'adjust', delta: -1, label: '' })}>−</button><button type="button" className="bb-secondary" aria-label={`Advance ${c.name} by one`} disabled={c.status !== 'Active' || c.progress === c.segments} onClick={() => effect({ id: uid(), clockId: c.id, action: 'adjust', delta: 1, label: '' })}>+</button></div></div>)}</div>}
    {clockPanelMode === 'expanded' && !op.clocks.some(c => !c.owner) && <p className="op-muted">No operation-wide clocks. Add one to track progress or escalating pressure.</p>}
  </div>
        </section>
 {tab === 'overview' && <section className="bb-panel op-stack"><h2 className="bb-section-title">Operation overview</h2><div className="op-grid"><Field label="Operation name" value={op.name} change={name => patch({ name })}/><Field label="Custom type" value={op.customType} change={customType => patch({ customType })}/></div><Tags label="Operation types" values={op.types} choices={operationTypes} change={types => patch({ types })}/><div className="op-grid">{([['premise', 'Premise'], ['briefing', 'Player mission briefing (explicitly shared)'], ['patron', 'Patron'], ['opposition', 'Opposition'], ['setting', 'Setting'], ['circumstances', 'Initial circumstances'], ['complications', 'Complications'], ['notes', 'GM notes']] as const).map(([key, label]) => <Field key={key} label={label} value={op[key]} multi change={v => patch({ [key]: v })}/>)}</div></section>}
 {tab==='factions'&&op&&<section className="bb-panel"><h2>Import tracked faction</h2><div className="op-actions"><select className="bb-input op-grow" aria-label="Faction to import" value={factionId} onChange={e=>setFactionId(e.target.value)}><option value="">Select a faction…</option>{factionLibrary.library.factions.filter(f=>!op.records.factions.some(r=>r.sourceFactionId===f.id)).map(f=><option key={f.id} value={f.id}>{f.name} · {f.partyDisposition}</option>)}</select><Btn disabled={!factionLibrary.library.factions.some(f=>f.id===factionId)||op.records.factions.some(r=>r.sourceFactionId===factionId)} onClick={()=>{const f=factionLibrary.library.factions.find(f=>f.id===factionId);if(!f)return;const record=factionRecord(f,factionLibrary.library);update(o=>({...o,records:{...o.records,factions:[...o.records.factions,record]}}));setFactionId('');}}>Add faction snapshot</Btn><Link className="text-primary hover:underline" href="/faction-tracker">Faction Tracker</Link></div><p className="op-muted">{factionLibrary.warning||'Imported factions are independent operation snapshots. Edit their disposition and activities here without altering the campaign tracker.'}</p></section>}
 {tab==='dossier'&&<section className="bb-panel op-stack"><div className="op-actions"><h2 className="bb-section-title op-grow">Player dossier sheet</h2><Btn primary onClick={showDossier}>Preview / share dossier</Btn></div><p className="op-muted">Collect the party’s leads, discoveries, evidence and rumors. Link entries to locations, NPCs, factions or objectives. Share discovered entries from this operation or select other saved operations for a cumulative handout. Copy it into a Roll20 journal handout or download / print it; no shared account or API is required.</p><p className="op-budget">{op.records.dossier.filter(r=>r.data.visibility==='Discovered').length} discovered · {op.records.dossier.filter(r=>r.data.visibility!=='Discovered').length} undiscovered</p></section>}
 {recordTab && <section className="op-stack"><div className="op-actions"><h2 className="bb-section-title op-grow">{kindLabels[recordTab]}</h2><Btn primary onClick={() => { const r = makeRecord(recordTab); update(o => ({ ...o, records: { ...o.records, [recordTab]: [...o.records[recordTab], r] } })); setQuery(''); setFilter(''); setFocus(r.id); }}>+ {singular[recordTab]}</Btn></div><div className="bb-panel op-actions"><input className="bb-input op-grow" aria-label="Search records" placeholder="Search names, notes, costs, benefits…" value={query} onChange={e => setQuery(e.target.value)}/><select aria-label="Filter records" className="bb-input" value={filter} onChange={e => setFilter(e.target.value)}><option value="">All records</option>{recordTab==='encounters'&&<option value="__information">Has information rewards</option>}{[...new Set(op.records[recordTab].flatMap(r => [...r.types, r.data.status, r.data.visibility, r.data.intelType].filter(Boolean)))].map(x => <option key={x}>{x}</option>)}{recordsOf(op).filter(x => x.kind !== recordTab).map(x => <option key={x.record.id} value={x.record.id}>Related: {x.record.name}</option>)}</select><select className="bb-input" aria-label="Sort or group records" value={group} onChange={e => setGroup(e.target.value)}><option value="manual">Manual order</option><option value="name">Name</option><option value="type">Type</option><option value="location">By location</option><option value="objective">By objective</option><option value="npc">By NPC</option></select></div>{!grouped.length && <p className="op-muted">No matching records. Add one whenever useful; all fields are optional.</p>}{grouped.map(r => <RecordEditor key={r.id} kind={recordTab} r={r} op={op} edit={p => update(o => ({ ...o, records: { ...o.records, [recordTab]: o.records[recordTab].map(x => x.id === r.id ? { ...x, ...p } : x) } }))} del={() => { if (window.confirm(`Delete ${r.name}? Associated encounter clocks and references will also be removed.`))
            update(o => removeRecord(o, r.id)); }} duplicate={() => { const copy = duplicateRecord(r); if(recordTab==='dossier')copy.data.visibility='Undiscovered'; const sourceClocks = op.clocks.filter(c => c.owner === r.id); const mapping = new Map(sourceClocks.map(c => [c.id, uid()])); copy.links = copy.links.map(id => mapping.get(id) ?? id); copy.effects = copy.effects.map(e => ({ ...e, clockId: mapping.get(e.clockId) ?? e.clockId })); const clocks = sourceClocks.map(c => ({ ...c, id: mapping.get(c.id)!, owner: copy.id, thresholds: c.thresholds.map(t => ({ ...t, id: uid() })), links: c.links.map(id => id === r.id ? copy.id : mapping.get(id) ?? id) })); update(o => ({ ...o, clocks: [...o.clocks, ...clocks], records: { ...o.records, [recordTab]: [...o.records[recordTab], copy] } })); setFocus(copy.id); }} move={d => { setGroup('manual'); update(o => { const a = [...o.records[recordTab]], i = a.findIndex(x => x.id === r.id), j = i + d; if (j >= 0 && j < a.length)
            [a[i], a[j]] = [a[j], a[i]]; return { ...o, records: { ...o.records, [recordTab]: a } }; }); }} jump={jump} clockCard={(c, compact) => renderClock(c, compact)} addClock={() => addClock(r.id)} apply={effect} createIntel={()=>createIntel(r.id)} grantIntel={id=>update(o=>grantInformation(o,r.id,id))} openRequested={focus===r.id}/>)}</section>}
 {tab === 'clocks' && <section className="op-stack"><div className="op-actions"><h2 className="bb-section-title op-grow">Clocks</h2><Btn primary onClick={() => addClock()}>+ Operation-wide clock</Btn></div><p className="op-muted">Add localized clocks within any encounter. Clock thresholds are reminders, not automatic rules. Reducing a clock does not necessarily undo earlier consequences.</p>{op.clocks.map(c => <div key={c.id} className="bb-panel">{c.owner && <div className="op-actions"><span>Associated encounter:</span><Btn onClick={() => jump(c.owner)}>{op.records.encounters.find(r => r.id === c.owner)?.name ?? 'Unknown'}</Btn></div>}{renderClock(c)}</div>)}{!op.clocks.length && <p>No clocks. They are entirely optional.</p>}</section>}
 {exportOpen && !print && <ExportDialog close={() => setExportOpen(false)}><section className="op-stack"><div className="op-actions"><Btn primary onClick={() => download(`${filename(op.name)}.json`, JSON.stringify({ version: 1, activeId: op.id, operations: [op] }, null, 2), 'application/json')}>Complete JSON backup (GM only)</Btn><Btn onClick={() => setMode('gm')}>GM dossier</Btn><Btn onClick={() => setMode('player')}>Player briefing</Btn><Btn onClick={()=>{setMode('dossier');setDossierOperationIds(null);}}>Player dossier sheet</Btn></div><strong>{mode === 'gm' ? 'GM dossier — private information included' : mode==='dossier'?'Player dossier — discovered intelligence only':'Player briefing — only explicitly shared text'}</strong>
 {mode==='dossier'?<div className="op-stack"><div className="op-actions"><Btn onClick={()=>setDossierOperationIds(null)}>This operation</Btn><Btn onClick={()=>setDossierOperationIds(lib.operations.filter(o=>!o.template).map(o=>o.id))}>All non-template operations</Btn><span className="op-muted">{dossierEntries.length} shareable entries</span></div><details className="op-subpanel"><summary>Select operations for a cumulative dossier</summary>{lib.operations.map(o=><label key={o.id} className="op-check"><input type="checkbox" checked={(dossierOperationIds??[op.id]).includes(o.id)} onChange={e=>{const ids=dossierOperationIds??[op.id];setDossierOperationIds(e.target.checked?[...ids,o.id]:ids.filter(id=>id!==o.id));}}/>{o.name}{o.template?' (template)':''}</label>)}</details><DossierSheet entries={dossierEntries}/></div>:<><Tags label="Included record categories" choices={[...recordKinds]} values={selected} change={v => setSelected(v as Kind[])}/><details className="op-subpanel"><summary>Choose individual records (optional)</summary><div className="op-actions"><Btn onClick={() => setRecordIds(null)}>Include all selected categories</Btn><Btn onClick={() => setRecordIds([])}>Clear individual selection</Btn></div>{recordsOf(op).filter(x => selected.includes(x.kind)).map(({ kind, record }) => <label key={record.id} className="op-check"><input type="checkbox" checked={recordIds === null || recordIds.includes(record.id)} onChange={e => { const base = recordIds ?? recordsOf(op).map(x => x.record.id); setRecordIds(e.target.checked ? [...base, record.id] : base.filter(id => id !== record.id)); }}/>{singular[kind]}: {record.name}</label>)}</details>{mode === 'player' && <label className="op-check"><input type="checkbox" checked={includeClocks} onChange={e => setIncludeClocks(e.target.checked)}/> Include explicitly public clocks</label>}{mode === 'gm' && <div className="op-actions"><label className="op-check"><input type="checkbox" checked={includeOverview} onChange={e => setIncludeOverview(e.target.checked)}/> Overview</label><label className="op-check"><input type="checkbox" checked={includeClocks} onChange={e => setIncludeClocks(e.target.checked)}/> Clocks</label><label className="op-check"><input type="checkbox" checked={includeStats} onChange={e => setIncludeStats(e.target.checked)}/> Complete statblocks</label></div>}</>}{warning && <p role="status" className="op-warning">{warning}</p>}<p className="op-muted">Review the preview before sharing. Player exports never include GM-only fields, undiscovered dossier entries, private record names, statblocks or clock triggers. Dossier sheets contain only the explicitly player-facing fields of discovered entries.</p><textarea className="bb-input op-preview" readOnly aria-label="Export preview" value={exportBody}/><div className="op-actions"><Btn primary onClick={() => download(`${mode==='dossier'?'intelligence-dossier':mode==='player'?'mission-briefing':filename(op.name)+'-gm'}.md`, exportBody, 'text/markdown;charset=utf-8')}>Download Markdown</Btn><Btn onClick={() => download(`${mode==='dossier'?'intelligence-dossier':mode==='player'?'mission-briefing':filename(op.name)+'-gm'}.txt`, exportBody, 'text/plain;charset=utf-8')}>Download text</Btn><Btn onClick={() => { if (!navigator.clipboard) {
            setWarning('Clipboard unavailable. Select and copy the preview instead.');
            return;
        } void navigator.clipboard.writeText(exportBody).then(() => setWarning('Copied export to clipboard.')).catch(() => setWarning('Clipboard unavailable. Select and copy the preview instead.')); }}>Copy</Btn><Btn onClick={() => setPrint(true)}>Print / save as PDF</Btn></div></section></ExportDialog>}
 </>}</div>{print && <article className="op-print">{mode==='dossier'?<DossierSheet entries={dossierEntries}/>:<pre>{exportBody}</pre>}</article>}</div>;
}
