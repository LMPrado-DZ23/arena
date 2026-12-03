import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t=await readFile(p,'utf8');
const bad=`  chrome.runtime.sendMessage({ type: 'CS_READY', href: location.href, hasComposer, contentLen }).catch(() => {
  try { chrome.runtime.sendMessage({ type: 'CS_INIT', href: location.href }).catch(() => {}); } catch {}
});`;
const good=`  chrome.runtime.sendMessage({ type: 'CS_INIT', href: location.href }).catch(() => {});
  chrome.runtime.sendMessage({ type: 'CS_READY', href: location.href, hasComposer, contentLen }).catch(() => {});`;
if(t.includes(bad)){ t=t.replace(bad,good); await writeFile(p,t,'utf8'); console.log('corrigido'); } else console.log('padrao nao encontrado');
