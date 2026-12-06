import { type ReactNode } from 'react';
import { singular, clamp, recordsOf, type Operation } from '@/lib/operationPlanner';

export const Btn = ({ children, onClick, primary = false, disabled = false }: {
    children: ReactNode;
    onClick: () => void;
    primary?: boolean;
    disabled?: boolean;
}) => <button type="button" className={primary ? 'bb-primary' : 'bb-secondary'} disabled={disabled} onClick={onClick}>{children}</button>;

export function Field({ label, value, change, options, multi = false, placeholder }: {
    label: string;
    value: string;
    change: (v: string) => void;
    options?: readonly string[];
    multi?: boolean;
    placeholder?: string;
}) { return <label className="op-field"><span>{label}</span>{options ? <select className="bb-input" value={value} onChange={e => change(e.target.value)}><option value="">Not specified</option>{options.map(o => <option key={o}>{o}</option>)}{value && !options.includes(value) && <option>{value}</option>}</select> : multi ? <textarea className="bb-input" rows={2} value={value} onChange={e => change(e.target.value)} placeholder={placeholder}/> : <input className="bb-input" value={value} onChange={e => change(e.target.value)} placeholder={placeholder}/>}</label>; }

export function Num({ label, value, min, max, change }: {
    label: string;
    value: number;
    min: number;
    max: number;
    change: (n: number) => void;
}) { return <label className="op-field"><span>{label}</span><input className="bb-input" type="number" min={min} max={max} value={value} onChange={e => { if (e.target.value !== '')
    change(clamp(Number(e.target.value), min, max)); }}/></label>; }

export function Tags({ label, values, choices, change }: {
    label: string;
    values: string[];
    choices: string[];
    change: (v: string[]) => void;
}) { return <fieldset className="op-field"><legend>{label}</legend><div className="op-actions">{[...new Set([...choices, ...values])].map(t => <button type="button" key={t} className={`bb-secondary ${values.includes(t) ? 'bb-selected' : ''}`} aria-pressed={values.includes(t)} onClick={() => change(values.includes(t) ? values.filter(v => v !== t) : [...values, t])}>{t}</button>)}</div></fieldset>; }

export function Related({ op, self, values, change, jump }: {
    op: Operation;
    self: string;
    values: string[];
    change: (v: string[]) => void;
    jump: (id: string) => void;
}) { const options = [...recordsOf(op).map(({ kind, record }) => ({ id: record.id, label: `${singular[kind]}: ${record.name}` })), ...op.clocks.map(c => ({ id: c.id, label: `Clock: ${c.name}` }))].filter(x => x.id !== self); return <div className="op-field"><span>Related records</span><select aria-label="Add related record" className="bb-input" value="" onChange={e => { if (e.target.value)
    change([...values, e.target.value]); }}><option value="">Add a connection…</option>{options.filter(x => !values.includes(x.id)).map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</select><div className="op-actions">{values.map(id => <span className="op-link" key={id}><button type="button" onClick={() => jump(id)}>{options.find(x => x.id === id)?.label ?? 'Missing record'}</button><button type="button" aria-label="Remove connection" onClick={() => change(values.filter(v => v !== id))}>×</button></span>)}</div></div>; }
