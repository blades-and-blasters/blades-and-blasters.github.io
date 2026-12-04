export function readPreference<T>(key: string, fallback: T, validate: (value:unknown)=>value is T): T {
  try { const raw = localStorage.getItem(`bb.${key}`); if (raw !== null) { const v:unknown=JSON.parse(raw); if(validate(v)) return v; } } catch { /* private mode or blocked storage */ }
  return fallback;
}
export function writePreference(key: string, value: unknown) { try { localStorage.setItem(`bb.${key}`,JSON.stringify(value)); } catch { /* UI still works without storage */ } }
export const isStringArray = (value: unknown): value is string[] => Array.isArray(value) && value.every(v=>typeof v==='string');
