import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\inject-harness.mjs';
let t = await readFile(p, 'utf8');
const start = t.indexOf('    await page.addInitScript(() => {');
const end = t.indexOf('    });', start) + '    });'.length;
if (start < 0) throw new Error('init script nao encontrado');
t = t.slice(0, start) + `    await page.addInitScript(() => {
      window.__reports = [];
      window.__arenaReport = (message) => window.__reports.push(message);
    });` + t.slice(end);
await writeFile(p, t, 'utf8');
console.log('stub de chrome removido do harness');
