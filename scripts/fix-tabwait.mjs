import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\diag-tab3.mjs';
let t=await readFile(p,'utf8');
if(!t.includes('waitForEvent')){
 t=t.replace("await p.evaluate(async()=>{await chrome.storage.local.remove('diagLog');document.getElementById('runTabs').click();});","const pagePromise=ctx.waitForEvent('page',{timeout:20000}).catch(()=>null);\nawait p.evaluate(async()=>{await chrome.storage.local.remove('diagLog');document.getElementById('runTabs').click();});\nconst tab=await pagePromise;\nconsole.log('ABA='+(tab?tab.url().slice(0,40):'nao abriu'));");
 await writeFile(p,t,'utf8');
}
console.log('espera de aba adicionada');
