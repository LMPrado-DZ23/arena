import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\core\\catalog.js';
let t = await readFile(p, 'utf8');
const before = "capture: capture(['[class*=\"markdown\"]', '[class*=\"search\"]'], ['.markdown', '[class*=\"rich-text\"]', 'p'])";
const after = "capture: capture(['.search-page', '[class*=\"search-page\"]', '[class*=\"markdown\"]'], ['[class*=\"markdown\"]', '[class*=\"rich-text\"]', 'article p', 'p'])";
if (t.includes(before)) { t = t.replace(before, after); await writeFile(p, t, 'utf8'); console.log('metaso capture trocada'); }
else console.log('padrao metaso nao encontrado');
