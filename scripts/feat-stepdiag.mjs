import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t=await readFile(p,'utf8');
if(!t.includes("diag('CS_STEP'")){
 t=t.replace("      case 'CS_PROGRESS':\n      case 'CS_DONE': {","      case 'CS_PROGRESS':\n      case 'CS_DONE': {\n        if (message.meta?.step) diag('CS_STEP', { id: message.providerId, step: message.meta.step });");
 await writeFile(p,t,'utf8');
}
console.log(t.includes("diag('CS_STEP'")?'step no diag':'falhou');
