import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\probe-chain.mjs';
let t = await readFile(p, 'utf8');
if (!t.includes("id: 'metaso'")) t = t.replace("const sites = [", "const sites = [\n  { id: 'metaso', url: 'https://metaso.cn/' },");
await writeFile(p, t, 'utf8');
console.log('metaso no probe');
