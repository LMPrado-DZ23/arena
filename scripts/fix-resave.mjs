import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\ui\\compare.js';
let t=await readFile(p,'utf8');
if(!t.includes("message.status === 'finished'")){
 t=t.replace("      entry.shareUrl = message.shareUrl || '';","      entry.shareUrl = message.shareUrl || '';\n      if (message.status === 'finished') saveRun(state.run).catch(() => {});");
 await writeFile(p,t,'utf8');
}
console.log(t.includes("message.status === 'finished'")?'resave no fim':'falhou');
