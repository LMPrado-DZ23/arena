import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\real-capture.mjs';
let t=await readFile(p,'utf8');
t=t.replace("    if (panel.status === 'done' || panel.status === 'error') {","    if ((panel.status === 'done' && (panel.text || '').length >= 2) || panel.status === 'error') {");
await writeFile(p,t,'utf8');
console.log('exige texto no poll');
