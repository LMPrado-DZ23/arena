import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
t = t.replace("        .map((candidate) => String(candidate.text || '').trim())", "        .map((value) => String(value || '').trim())");
t = t.replace("        for (const candidate of readCandidates(config.capture || {})) {\n          const part = freshPart(candidate.text);", "        for (const candidate of readCandidates(config.capture || {})) {\n          const part = freshPart(candidate);");
await writeFile(p, t, 'utf8');
console.log(t.includes('freshPart(candidate)') ? 'corrigido' : 'nao encontrou');
