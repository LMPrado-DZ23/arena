import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\inject-harness.mjs';
let t = await readFile(p, 'utf8');
t = t.replace("meta2=${JSON.stringify(record.second.meta)}`", "meta2=${JSON.stringify(record.second.meta)} erro2=\"${(record.second.error||'').slice(0,90)}\"`");
await writeFile(p, t, 'utf8');
console.log('erro2 na impressao');
