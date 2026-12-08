import { STORAGE_KEY, parseLibrary, exampleOperation, type Library } from './operationPlanner';
import { WALKTHROUGH_NAME, walkthroughOperation } from './operationPlannerWalkthrough';

export type ClockPanelMode = 'compact' | 'expanded' | 'minimized';

export const CLOCK_PANEL_KEY = 'bb.operation-planner.clock-panel';

export function initialClockPanelMode(): ClockPanelMode { try {
    const saved = localStorage.getItem(CLOCK_PANEL_KEY);
    if (saved === 'expanded' || saved === 'minimized' || saved === 'compact')
        return saved;
}
catch { /* Storage may be blocked; use the default. */ } return 'compact'; }

// Install the two starter operations once per library. Preserve existing data and
// selection, and do not recreate starters that the GM subsequently deletes.
export function withStarterOperations(library: Library): Library {
    if (library.starterOperationsAdded) return library;
    const operations = [...library.operations];
    let example = operations.find(o => o.name === 'Operation False Flag');
    if (!example) { example = exampleOperation(); operations.push(example); }
    if (!operations.some(o => o.name === WALKTHROUGH_NAME)) operations.push(walkthroughOperation());
    return { ...library, operations, activeId: library.activeId || example.id, starterOperationsAdded: true };
}

export function initialLibrary(): { library: Library; warning: string; needsSave: boolean } {
    const empty: Library = { version: 1, activeId: '', operations: [] };
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const previous = raw ? parseLibrary(JSON.parse(raw)) : empty;
        const library = withStarterOperations(previous);
        return { library, warning: '', needsSave: library !== previous };
    } catch {
        return { library: empty, warning: 'Saved operations could not be read. Existing storage has not been overwritten. Import a backup or start a new operation to continue.', needsSave: false };
    }
}

export function download(name: string, body: string, type: string) { const url = URL.createObjectURL(new Blob([body], { type })); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }

export const filename = (name: string) => name.replace(/[^a-z0-9_-]+/gi, '-').replace(/^-|-$/g, '') || 'operation';
