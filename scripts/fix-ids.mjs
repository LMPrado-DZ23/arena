import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t=await readFile(p,'utf8');
if(t.includes("diag('TAB_OPEN_START', { ids });")){
 t=t.replace("diag('TAB_OPEN_START', { ids });","diag('TAB_OPEN_START', { ids: providerIds });");
 await writeFile(p,t,'utf8');
 console.log('ids corrigido');
} else console.log('padrao nao encontrado');
