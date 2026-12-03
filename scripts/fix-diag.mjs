import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
t = t.replace("report({ type: 'CS_DONE', jobId, providerId, ok: false, error: 'sem resposta utilizavel na captura' });", "report({ type: 'CS_DONE', jobId, providerId, ok: false, error: `sem resposta utilizavel (best=${best.length}, baseline=${baselineLongest.length}, cands=${readCandidates(config.capture || {}).length})` });");
await writeFile(p, t, 'utf8');
console.log('diagnostico no erro');
