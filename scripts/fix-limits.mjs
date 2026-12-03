import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t = await readFile(p, 'utf8');
t = t.replace("limits: { captureMs: 150000, stableRounds: 2, pollMs: 900 }", "limits: { captureMs: 90000, stableRounds: 4, pollMs: 1100 }");
await writeFile(p, t, 'utf8');
console.log('limites ajustados');
