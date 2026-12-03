import { readFile, writeFile } from 'node:fs/promises';
const r='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
let b=await readFile(r+'\\src\\background.js','utf8');
if(!b.includes("diag('TAB_OPEN'")){
 b=b.replace("async function openProviderTabs(", "async function openProviderTabs(");
 const m=b.indexOf('async function openProviderTabs');
 const brace=b.indexOf('{', m);
 b=b.slice(0,brace+1)+"\n  diag('TAB_OPEN_START', { ids });\n"+b.slice(brace+1);
 await writeFile(r+'\\src\\background.js',b,'utf8');
}
let i=await readFile(r+'\\src\\content\\inject.js','utf8');
if(!i.includes("diag('CS_INIT'")){
 i=i.replace("(() => {", "(() => {\n  try { chrome.runtime.sendMessage({ type: 'CS_INIT', href: location.href }).catch(() => {}); } catch {}\n");
 await writeFile(r+'\\src\\content\\inject.js',i,'utf8');
}
console.log('instrumentado');
