import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t=await readFile(p,'utf8');
if(!t.includes('frameId !== 0')){
 t=t.replace("      case 'CS_HELLO': {\n        diag('CS_HELLO', { href: String(message.href || '').slice(0, 120) });","      case 'CS_HELLO': {\n        if (sender?.frameId !== 0) {\n          sendResponse({ job: null });\n          return;\n        }\n        diag('CS_HELLO', { href: String(message.href || '').slice(0, 120) });");
 await writeFile(p,t,'utf8');
}
console.log(t.includes('frameId !== 0')?'guarda de frame aplicada':'falhou');
