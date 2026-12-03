import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\inject-harness.mjs';
let t = await readFile(p, 'utf8');
const lines = t.split('\n');
const idx = lines.findIndex((line) => line.includes('erro2="${record.second.error'));
if (idx < 0) throw new Error('linha nao encontrada');
lines[idx] = "`${id}: 1ª=${record.first.ok ? 'ok' : 'falha'} (${record.first.text.length}c) meta1=${JSON.stringify(record.first.meta)} · 2ª=${record.second.ok ? 'ok' : 'falha'} (${record.second.text.length}c) meta2=${JSON.stringify(record.second.meta)}`";
await writeFile(p, lines.join('\n'), 'utf8');
console.log('impressao com meta ok');
