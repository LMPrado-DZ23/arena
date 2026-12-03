import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\core\\catalog.js';
let t = await readFile(p, 'utf8');
const at = t.indexOf("id: 'metaso'");
const stepsAt = t.indexOf('steps: chatSteps(', at);
const lineEnd = t.indexOf('\n', stepsAt);
const current = t.slice(stepsAt, lineEnd);
if (current.includes('button[aria-label*="搜索"')) { console.log('ja tem'); }
else {
  const replaced = "steps: chatSteps(\n      ['textarea', 'div[contenteditable=\"true\"]'],\n      ['button[type=\"submit\"]', 'button[aria-label*=\"搜索\"]', 'button[aria-label*=\"Search\" i]', 'button[aria-label*=\"Send\" i]']\n    ),";
  t = t.slice(0, stepsAt) + replaced + t.slice(lineEnd);
  await writeFile(p, t, 'utf8');
  console.log('metaso submit com botao');
}
