import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\core\\catalog.js';
let t = await readFile(p, 'utf8');
const at = t.indexOf("id: 'poe'");
if (at < 0) throw new Error('poe nao encontrado');
const capAt = t.indexOf('capture:', at);
const lineEnd = t.indexOf('\n', capAt);
const current = t.slice(capAt, lineEnd);
const next = "capture: capture(['[class*=\"ChatMessage\"]', '[class*=\"message\"]', '[class*=\"Message\"]'], ['[class*=\"Markdown\"]', '[class*=\"markdown\"]', 'p']),";
if (current.includes('ChatMessage')) console.log('ja aplicado');
else {
  t = t.slice(0, capAt) + next + t.slice(lineEnd);
  await writeFile(p, t, 'utf8');
  console.log('poe capture atualizada');
}
