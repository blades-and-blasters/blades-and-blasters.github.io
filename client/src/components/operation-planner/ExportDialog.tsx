import { useEffect, useRef, type ReactNode } from 'react';
import { Btn } from '@/components/operation-planner/fields';

export function ExportDialog({ children, close }: {
    children: ReactNode;
    close: () => void;
}) { const dialog = useRef<HTMLDialogElement>(null); useEffect(() => { const el = dialog.current; if (el && !el.open)
    el.showModal(); return () => { if (el?.open)
    el.close(); }; }, []); return <dialog ref={dialog} className="op-export-dialog" aria-labelledby="op-export-title" onCancel={e => { e.preventDefault(); close(); }}><div className="op-actions op-export-heading"><h2 id="op-export-title" className="bb-section-title op-grow">Export operation</h2><Btn onClick={close}>Close</Btn></div>{children}</dialog>; }
