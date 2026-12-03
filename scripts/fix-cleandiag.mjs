import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\diag-tab3.mjs';
let t=await readFile(p,'utf8');
if(!t.includes("remove('diagLog')")){
 t=t.replace("await p.evaluate(()=>document.getElementById('runTabs').click());","await p.evaluate(async()=>{await chrome.storage.local.remove('diagLog');document.getElementById('runTabs').click();});");
 await writeFile(p,t,'utf8');
}
console.log('anel limpo antes do run');
