import { STORAGE_KEY, parseLibrary, type Library } from './operationPlanner';

export type ClockPanelMode = 'compact' | 'expanded' | 'minimized';

export const CLOCK_PANEL_KEY = 'bb.operation-planner.clock-panel';

export function initialClockPanelMode(): ClockPanelMode { try {
    const saved = localStorage.getItem(CLOCK_PANEL_KEY);
    if (saved === 'expanded' || saved === 'minimized' || saved === 'compact')
        return saved;
}
catch { /* Storage may be blocked; use the default. */ } return 'compact'; }

export function initialLibrary(): {
    library: Library;
    warning: string;
} { try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw)
        return { library: parseLibrary(JSON.parse(raw)), warning: '' };
}
catch {
    return { library: { version: 1, activeId: '', operations: [] }, warning: 'Saved operations could not be read. Existing storage has not been overwritten. Import a backup or start a new operation to continue.' };
} return { library: { version: 1, activeId: '', operations: [] }, warning: '' }; }

export function download(name: string, body: string, type: string) { const url = URL.createObjectURL(new Blob([body], { type })); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }

export const filename = (name: string) => name.replace(/[^a-z0-9_-]+/gi, '-').replace(/^-|-$/g, '') || 'operation';
