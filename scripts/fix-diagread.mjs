import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\diag-tab3.mjs';
let t=await readFile(p,'utf8');
t=t.replace("return {diag:(diagLog||[]).map(e=>e.type+':'+(e.href||e.jobId||'')).slice(-6)","return {diag:(diagLog||[]).map(e=>e.type+(e.step?(':'+e.step):(e.href?(':'+String(e.href).slice(8,40)):''))).slice(-20)");
await writeFile(p,t,'utf8');
console.log('leitura completa');
