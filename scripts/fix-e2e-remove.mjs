import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\extension.mjs';
let t = await readFile(p, 'utf8');
const start = t.indexOf("    const firstFrameMarked = await page.evaluate");
const end = t.indexOf("    pass('job iniciado'");
if (start >= 0 && end > start) t = t.slice(0, start) + t.slice(end);
await writeFile(p, t, 'utf8');
console.log('bloco de segunda rodada removido do meio do E2E');
