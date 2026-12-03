import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t=await readFile(p,'utf8');
const a=`        if (!provider) {
          sendResponse({ job: null });
          return;
        }`;
const a2=`        if (!provider) {
          diag('CS_NOPROVIDER', { href: String(message.href || '').slice(0, 60) });
          sendResponse({ job: null });
          return;
        }`;
const b=`        if (!job) {
          sendResponse({ job: null });
          return;`;
const b2=`        if (!job) {
          diag('CS_NOJOB', {
            href: String(message.href || '').slice(0, 60),
            id: provider.id,
            running: Object.values(state.jobs).filter((item) => item.status === 'running').length
          });
          sendResponse({ job: null });
          return;`;
if(!t.includes('CS_NOJOB')){
 if(!t.includes(a)||!t.includes(b)) throw new Error('bloco nao encontrado');
 t=t.replace(a,a2).replace(b,b2);
 await writeFile(p,t,'utf8');
}
console.log(t.includes('CS_NOJOB')?'CS_NOJOB aplicado':'falhou');
