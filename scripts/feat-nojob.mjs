import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t=await readFile(p,'utf8');
if(!t.includes('CS_NOJOB')){
 t=t.replace("        if (!job || job.panels[provider.id].started) {","        if (!job || job.panels[provider.id].started) {\n          diag('CS_NOJOB', {\n            href: String(message.href || '').slice(0, 60),\n            id: provider.id,\n            running: Object.values(state.jobs).filter((item) => item.status === 'running').length,\n            started: Boolean(job)\n          });");
 await writeFile(p,t,'utf8');
}
console.log(t.includes('CS_NOJOB')?'CS_NOJOB aplicado':'falhou');
