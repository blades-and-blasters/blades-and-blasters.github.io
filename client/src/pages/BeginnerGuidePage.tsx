import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronRight, Dices, RotateCcw } from 'lucide-react';
import { PageHeader, PortalLink } from '@/components/SitePrimitives';
import { RuleMarkdown } from '@/components/RuleMarkdown';
import { beginnerChecklist, beginnerCheckResult, beginnerDieSizes, rollBeginnerDie, beginnerGuideIntro, beginnerGuideNext, beginnerGuideTitle, beginnerTopics } from '@/lib/game-data/beginner-guide';
import { readPreference, writePreference, isStringArray } from '@/lib/localPreferences';
import './beginner-guide.css';

const sectionId = (id: string) => `beginner-${id}`;
const signed = (value: number) => value >= 0 ? `+${value}` : `−${Math.abs(value)}`;

function DiceSampler() {
  const [result, setResult] = useState<{ sides: number; value: number } | null>(null);
  return <div className="beginner-demo">
    <div className="beginner-demo-heading"><Dices size={19} aria-hidden="true"/><h3>Try the dice</h3></div>
    <p className="text-sm text-muted-foreground">Choose any die to roll it. Rolling a d6 always produces a number from 1 to 6.</p>
    <div className="beginner-dice">
      {beginnerDieSizes.map(sides => <button key={sides} type="button" onClick={() => setResult({ sides, value: rollBeginnerDie(sides) })} className={`beginner-die bb-secondary ${result?.sides === sides ? 'bb-selected' : ''}`} aria-label={`Roll one ${sides}-sided die`}>
        <span className={`beginner-die-face beginner-die-${sides}`} aria-hidden="true">d{sides}</span>
        <span>{sides} sides</span>
      </button>)}
    </div>
    <div className="beginner-dice-result" aria-live="polite">
      {result ? <><span className="text-muted-foreground">1d{result.sides} →</span> <strong className="beginner-number">{result.value}</strong></> : <span className="text-muted-foreground">Select a die to see its result.</span>}
    </div>
  </div>;
}

function CheckPractice() {
  const [die, setDie] = useState(12);
  const [modifier, setModifier] = useState(3);
  const [dc, setDc] = useState(15);
  const { total, success } = beginnerCheckResult(die, modifier, dc);
  return <div className="beginner-demo">
    <div className="beginner-demo-heading"><Dices size={19} aria-hidden="true"/><h3>Practice a d20 ability check</h3></div>
    <p className="text-sm text-muted-foreground">Roll the d20, or choose its result. Adjust the modifier and DC to see how a check is resolved. This exercise uses the standard numeric comparison for an ability check, not attack or saving throw exceptions.</p>
    <div className="beginner-check-controls">
      <label className="beginner-range"><span>Die result <strong>{die}</strong></span><input type="range" min={1} max={20} value={die} onChange={e => setDie(Number(e.target.value))}/></label>
      <label className="beginner-range"><span>Check modifier <strong>{signed(modifier)}</strong></span><input type="range" min={-5} max={10} value={modifier} onChange={e => setModifier(Number(e.target.value))}/></label>
      <label className="beginner-range"><span>Difficulty Class <strong>{dc}</strong></span><input type="range" min={5} max={30} value={dc} onChange={e => setDc(Number(e.target.value))}/></label>
    </div>
    <button type="button" className="bb-primary beginner-roll" onClick={() => setDie(rollBeginnerDie(20))}><Dices size={17}/> Roll d20</button>
    <div className="beginner-equation" aria-label={`Die ${die} plus modifier ${modifier} equals total ${total}; DC ${dc}`}>
      <div><span>Die</span><strong>{die}</strong></div>
      <b aria-hidden="true">{modifier < 0 ? '−' : '+'}</b>
      <div><span>Modifier</span><strong>{Math.abs(modifier)}</strong></div>
      <b aria-hidden="true">=</b>
      <div><span>Total</span><strong>{total}</strong></div>
      <b aria-hidden="true">vs.</b>
      <div><span>DC</span><strong>{dc}</strong></div>
    </div>
    <div className={`beginner-outcome ${success ? 'beginner-success' : 'beginner-failure'}`} aria-live="polite">
      <strong>{success ? 'Success' : 'Failure'}</strong>
      <span>{success ? `Your total meets or exceeds ${dc}.` : `Your total is ${dc - total} below the target.`}</span>
    </div>
  </div>;
}

function AdvantageExample() {
  return <div className="beginner-demo">
    <h3>Example: two rolls, one result</h3>
    <div className="beginner-advantage">
      <div className="beginner-adv-choice">
        <strong>Advantage</strong>
        <div className="beginner-pair"><span className="beginner-face beginner-discarded">7</span><span className="beginner-face beginner-success">16</span></div>
        <span>Use 16 — the higher result.</span>
      </div>
      <div className="beginner-adv-choice">
        <strong>Disadvantage</strong>
        <div className="beginner-pair"><span className="beginner-face beginner-failure">7</span><span className="beginner-face beginner-discarded">16</span></div>
        <span>Use 7 — the lower result.</span>
      </div>
    </div>
    <p className="text-sm text-muted-foreground">Add the same normal modifiers after you choose the applicable die.</p>
  </div>;
}

function AttackExample() {
  return <div className="beginner-demo">
    <h3>Example: attack and damage</h3>
    <p className="text-sm text-muted-foreground">Illustrative weapon statistics. Your own weapon and abilities determine your actual modifiers and damage.</p>
    <div className="beginner-attack">
      <div><span>Attack roll</span><strong>13 + 5 = 18</strong></div>
      <div><span>Enemy AC</span><strong>15</strong></div>
      <div className="beginner-outcome beginner-success"><strong>Hit</strong><span>18 meets or exceeds 15.</span></div>
    </div>
    <div className="beginner-attack-damage">
      <span>Damage · 2d6 + 3</span>
      <div className="beginner-pair"><span className="beginner-face">4</span><b>+</b><span className="beginner-face">5</span><b>+ 3 =</b><strong className="beginner-number">12</strong></div>
    </div>
    <p className="text-sm text-muted-foreground">The hit deals 12 damage before any applicable damage reduction.</p>
  </div>;
}

const columns = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const mapLegend = [
  { type: 'player', label: 'Your character' }, { type: 'ally', label: 'Ally' }, { type: 'enemy', label: 'Enemy' },
  { type: 'cover', label: 'Crate / potential Cover' }, { type: 'wall', label: 'Wall' }, { type: 'rough', label: 'Difficult Terrain' }, { type: 'area', label: 'Example area effect' },
] as const;
type CellType = typeof mapLegend[number]['type'];
const occupants: Record<string, { type: Exclude<CellType, 'area'>; text: string; name: string }> = {
  B5: { type: 'player', text: 'YOU', name: 'Your character' },
  B2: { type: 'ally', text: 'ALLY', name: 'Ally' },
  G2: { type: 'enemy', text: 'E1', name: 'Enemy 1' },
  H5: { type: 'enemy', text: 'E2', name: 'Enemy 2' },
  D5: { type: 'cover', text: 'CRATE', name: 'Cargo crate' },
  E2: { type: 'wall', text: 'WALL', name: 'Wall' },
  E3: { type: 'wall', text: 'WALL', name: 'Wall' },
  C3: { type: 'rough', text: '···', name: 'Rubble (Difficult Terrain)' },
  D3: { type: 'rough', text: '···', name: 'Rubble (Difficult Terrain)' },
};
const areaSquares = new Set(['F3','G3','H3','F4','G4','H4','F5','G5','H5']);

function TacticalMap() {
  return <figure className="beginner-demo beginner-map-figure">
    <div className="beginner-demo-heading"><h3>Example battlefield</h3><span className="text-sm text-muted-foreground">1 square = 5ft</span></div>
    <div className="beginner-map-scroll" tabIndex={0} aria-label="Tactical map; scroll horizontally on smaller screens">
      <div className="beginner-map" role="img" aria-label="Eight columns A through H and six numbered rows. You are at B5; an ally is at B2, and enemies are at G2 and H5. A crate at D5 may provide cover. A wall at E2 and E3 blocks a direct line between the ally and enemy at G2. Rubble occupies C3 and D3. A highlighted area around G4 covers F3 to H5, including enemy H5.">
        <span aria-hidden="true" className="beginner-map-label"/>
        {columns.map(col => <span aria-hidden="true" className="beginner-map-label" key={col}>{col}</span>)}
        {Array.from({ length: 6 }, (_, i) => i + 1).flatMap(row => [
          <span aria-hidden="true" key={`row-${row}`} className="beginner-map-label">{row}</span>,
          ...columns.map(col => {
            const square = `${col}${row}`;
            const occupant = occupants[square];
            const area = areaSquares.has(square);
            return <span aria-hidden="true" key={square} title={`${square}${occupant ? ` — ${occupant.name}` : ''}${area ? ' — example area effect' : ''}`} className={`beginner-map-cell ${area ? 'beginner-map-area' : ''}`}>
              {occupant ? <span className={`beginner-map-token beginner-map-${occupant.type}`}>{occupant.text}</span> : square === 'G4' ? <span className="beginner-map-origin">+</span> : null}
            </span>;
          })
        ])}
      </div>
    </div>
    <figcaption>
      <ul className="beginner-map-legend">
        {mapLegend.map(item => <li key={item.type}><span className={`beginner-map-swatch beginner-map-${item.type}`} aria-hidden="true"/>{item.label}</li>)}
      </ul>
      <ul className="beginner-map-examples">
        <li>Moving from B5 to C5 costs 5ft of movement. The crate in D5 may provide Cover against a ranged attack from H5; the GM determines its grade.</li>
        <li>The wall at E2–E3 obstructs direct line of sight between the ally at B2 and Enemy 1 at G2.</li>
        <li>Moving through rubble in C3–D3 costs twice as much movement.</li>
        <li>The highlighted squares illustrate a 5ft radius centered on G4 (using the rule that any portion of a creature's space inside the area is affected). Enemy 2 is inside the area. Any ally in that area could be affected too.</li>
      </ul>
    </figcaption>
  </figure>;
}

const checklistKey = 'beginner-guide.checklist.v1';
const checklistItems = beginnerChecklist.flatMap(group => group.items);
const validChecklistIds = new Set(checklistItems.map(item => item.id));

function FirstSessionChecklist() {
  const [checked, setChecked] = useState<string[]>(() => [...new Set(readPreference(checklistKey, [], isStringArray).filter(id => validChecklistIds.has(id)))]);
  useEffect(() => writePreference(checklistKey, checked), [checked]);
  const count = checked.length;
  return <div className="beginner-demo">
    <div className="beginner-demo-heading">
      <h3>First-session checklist</h3>
      <span className="beginner-check-status" aria-live="polite">{count}/{checklistItems.length} ready</span>
    </div>
    <progress aria-label="First-session preparation" className="beginner-progress" value={count} max={checklistItems.length}/>
    {count === checklistItems.length && <p className="beginner-ready" role="status"><CheckCircle2 size={18}/> You're ready to get started!</p>}
    <div className="beginner-checklist">
      {beginnerChecklist.map(group => <fieldset key={group.title}>
        <legend>{group.title}</legend>
        {group.items.map(item => <label key={item.id}>
          <input type="checkbox" checked={checked.includes(item.id)} onChange={e => { const selected = e.target.checked; setChecked(old => selected ? [...new Set([...old, item.id])] : old.filter(id => id !== item.id)); }}/>
          <span className={checked.includes(item.id) ? 'beginner-checked' : undefined}>{item.label}</span>
        </label>)}
      </fieldset>)}
    </div>
    <div className="beginner-demo-heading"><p className="text-xs text-muted-foreground">Your checklist stays in this browser.</p><button type="button" className="bb-secondary" onClick={() => setChecked([])} disabled={!count}><RotateCcw size={15}/> Reset checklist</button></div>
  </div>;
}

function NextPages() {
  return <div className="beginner-next">
    {beginnerGuideNext.map(page => <PortalLink key={page.href} {...page} icon={<BookOpen size={19}/>}/>)}
  </div>;
}

function TopicLinks() {
  return <ol>{beginnerTopics.map(({ id, title }, index) => <li key={id}><a href={`#${sectionId(id)}`}><span className="beginner-topic-number">{index + 1}.</span> {title}</a></li>)}</ol>;
}

function Supplement({ type }: { type?: string }) {
  switch (type) {
    case 'dice': return <DiceSampler/>;
    case 'check': return <CheckPractice/>;
    case 'advantage': return <AdvantageExample/>;
    case 'attack': return <AttackExample/>;
    case 'map': return <TacticalMap/>;
    case 'checklist': return <FirstSessionChecklist/>;
    case 'next': return <NextPages/>;
    default: return null;
  }
}

export default function BeginnerGuidePage() {
  // Search results may deep-link to a chapter by hash. Scroll after content mounts.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id.startsWith('beginner-')) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, []);
  return <div className="bb-page beginner-page">
    <PageHeader eyebrow="Getting Started / Beginner's Guide" title={beginnerGuideTitle} description={beginnerGuideIntro}/>
    <div className="beginner-layout">
      <aside className="beginner-desktop-nav bb-panel">
        <nav aria-label="Beginner guide topics"><h2>On this page</h2><TopicLinks/></nav>
      </aside>
      <details className="beginner-mobile-nav bb-panel">
        <summary>On this page <ChevronRight size={16} aria-hidden="true"/></summary>
        <nav aria-label="Beginner guide topics"><TopicLinks/></nav>
      </details>
      <article className="beginner-content">
        {beginnerTopics.map((topic, index) => <section id={sectionId(topic.id)} className="bb-panel beginner-topic" key={topic.id}>
          <h2 className="bb-section-title">{index + 1}. {topic.title}</h2>
          <div className="beginner-prose"><RuleMarkdown>{topic.body}</RuleMarkdown></div>
          <Supplement type={topic.supplement}/>
        </section>)}
      </article>
    </div>
  </div>;
}
