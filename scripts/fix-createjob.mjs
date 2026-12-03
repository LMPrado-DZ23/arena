import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t = await readFile(p, 'utf8');
t = t.replace("async function createJob(prompt, providerIds) {", "const jobFiles = new Map();\n\nasync function createJob(prompt, providerIds, file = null) {");
await writeFile(p, t, 'utf8');
console.log(t.includes('createJob(prompt, providerIds, file = null)') ? 'assinatura ok' : 'falhou');
