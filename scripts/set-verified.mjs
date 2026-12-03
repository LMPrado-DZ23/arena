import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const harness = JSON.parse(await readFile(root + '\\docs\\evidence\\inject-harness.json', 'utf8'));
const green = harness
  .filter((row) => row.first?.ok && row.second?.ok)
  .filter((row) => (row.first.text || '').length >= 2 && (row.second.text || '').length >= 2)
  .filter((row) => row.first.text !== row.second.text)
  .map((row) => row.id);
const partial = harness.filter((row) => !green.includes(row.id) && row.first?.ok).map((row) => row.id);
const p = root + '\\src\\core\\catalog.js';
let t = await readFile(p, 'utf8');
const match = t.match(/const VERIFIED_IDS = new Set\(\[[\s\S]*?\]\);/);
if (!match) throw new Error('VERIFIED_IDS nao encontrado');
const list = [...new Set(green)].map((id) => `  '${id}'`).join(',\n');
t = t.replace(match[0], `// Verificadas com o content script real: duas perguntas seguidas capturadas.\nconst VERIFIED_IDS = new Set([\n${list}\n]);`);
await writeFile(p, t, 'utf8');
console.log('verificadas:', green.join(', ') || 'nenhuma', '| parciais:', partial.join(', '));
