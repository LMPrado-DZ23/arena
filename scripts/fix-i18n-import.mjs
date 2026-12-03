import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\ui\\compare.js';
let t = await readFile(p, 'utf8');
if (!t.includes("core/i18n.js")) {
  t = t.replace("const $ = (id) => document.getElementById(id);", "import { applyTranslations } from '../core/i18n.js';\n\nconst $ = (id) => document.getElementById(id);");
  await writeFile(p, t, 'utf8');
}
console.log(t.includes('core/i18n.js') ? 'import ok' : 'falhou');
