import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
if (!t.includes('perguntar')) {
  t = t.replace("return /(^|\\s)(send|enviar|submit)(\\s|$)/.test(label) && !el.disabled;", "return /(^|\\s)(send|enviar|submit|ask|perguntar|pesquisar|搜索|发送)(\\s|$)/.test(label) && !el.disabled;");
  await writeFile(p, t, 'utf8');
}
console.log(t.includes('perguntar') ? 'rotulos ampliados' : 'falhou');
