import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const i = root + '\\src\\content\\inject.js';
let t = await readFile(i, 'utf8');
if (!t.includes('__arenaReport')) {
  t = t.replace("function report(message) {", "function report(message) {\n    try {\n      if (typeof window.__arenaReport === 'function') {\n        window.__arenaReport(message);\n        return;\n      }\n    } catch {\n      /* canal de teste indisponivel */\n    }");
  await writeFile(i, t, 'utf8');
}
const h = root + '\\e2e\\inject-harness.mjs';
let s = await readFile(h, 'utf8');
if (!s.includes('__arenaReport')) {
  s = s.replace("      window.__reports = [];", "      window.__reports = [];\n      window.__arenaReport = (message) => window.__reports.push(message);");
  await writeFile(h, s, 'utf8');
}
console.log('canal de relato por window aplicado');
