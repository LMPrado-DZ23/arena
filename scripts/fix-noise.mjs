import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\extension.mjs';
let t = await readFile(p, 'utf8');
if (!t.includes('invalid/')) {
  // filtra ruido do proprio Chrome ao recarregar favicon de pagina de extensao
  t = t.replace("page.on('console'", "page.on('console'");
  t = t.replace("if (message.type() === 'error')", "if (message.type() === 'error' && !/chrome-extension:\\/\\/invalid\\//.test(message.text()))");
}
await writeFile(p, t, 'utf8');
console.log('filtro de ruido aplicado');
