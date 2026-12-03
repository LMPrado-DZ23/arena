import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const p = root + '\\scripts\\set-verified.mjs';
let t = await readFile(p, 'utf8');
if (!t.includes('distint')) {
  t = t.replace("const green = harness.filter((row) => row.first?.ok && (row.first.text || '').length >= 2 && row.second?.ok && (row.second.text || '').length >= 2).map((row) => row.id);", "const green = harness\n  .filter((row) => row.first?.ok && row.second?.ok)\n  .filter((row) => (row.first.text || '').length >= 2 && (row.second.text || '').length >= 2)\n  .filter((row) => row.first.text !== row.second.text)\n  .map((row) => row.id);");
  await writeFile(p, t, 'utf8');
}
console.log('verified exige textos distintos');
