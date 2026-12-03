import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
const idx = t.indexOf("insertText");
if (idx < 0) throw new Error('insertText nao encontrado');
if (!t.includes("execCommand('delete'")) {
  const lineStart = t.lastIndexOf('\n', idx) + 1;
  const indent = t.slice(lineStart).match(/^\s*/)[0];
  t = t.slice(0, lineStart) + `${indent}document.execCommand('delete', false);\n` + t.slice(lineStart);
  await writeFile(p, t, 'utf8');
}
console.log(t.includes("execCommand('delete'") ? 'delete inserido' : 'falhou');
