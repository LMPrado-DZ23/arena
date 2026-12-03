import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\inject-harness.mjs';
let t = await readFile(p, 'utf8');
t = t.replace("`${id}: 1ª=${record.first.ok ? 'ok' : 'falha'} (${record.first.text.length}c) · 2ª=${record.second.ok ? 'ok' : 'falha'} (${record.second.text.length}c)`", "`${id}: 1ª=${record.first.ok ? 'ok' : 'falha'} (${record.first.text.length}c) erro1=\"${record.first.error.slice(0,70)}\" · 2ª=${record.second.ok ? 'ok' : 'falha'} (${record.second.text.length}c) erro2=\"${record.second.error.slice(0,70)}\"`");
await writeFile(p, t, 'utf8');
console.log('ok');
