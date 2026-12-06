import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// The compatibility entry point is the source of truth for module order.
const entry = new URL('../client/src/lib/gameData.ts', import.meta.url);
const modules = [...readFileSync(entry, 'utf8').matchAll(/^export \* from "(\.\/game-data\/[^"\n]+)";$/gm)];
if (!modules.length) throw new Error('No game data modules found');
const snapshot = modules.map(([, path]) => {
  const source = readFileSync(new URL(path + '.ts', entry), 'utf8');
  return source.replace(/^import type \{[^}]+\} from "\.\/class-types";\r?\n\r?\n/, '').trimEnd();
}).join('\n\n') + '\n';
if (process.argv[2]) writeFileSync(resolve(process.argv[2]), snapshot);
else process.stdout.write(snapshot);
