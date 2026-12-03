import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t=await readFile(p,'utf8');
if(!t.includes("case 'CS_INIT'")){
 t=t.replace("      case 'CS_READY': {","      case 'CS_INIT': {\n        diag('CS_INIT', { href: String(message.href || '').slice(0, 120) });\n        sendResponse({ ok: true });\n        return;\n      }\n\n      case 'CS_READY': {");
 await writeFile(p,t,'utf8');
}
console.log('case CS_INIT');
