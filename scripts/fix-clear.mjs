import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
if (!t.includes("execCommand('delete')")) {
  t = t.replace("        const inserted = document.execCommand('insertText', false, value);", "        // limpa rascunho existente antes de escrever (Kimi mantem texto antigo)\n        document.execCommand('delete', false);\n        const inserted = document.execCommand('insertText', false, value);");
  await writeFile(p, t, 'utf8');
}
console.log(t.includes("execCommand('delete')") ? 'limpeza aplicada' : 'falhou');
