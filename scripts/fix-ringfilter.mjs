import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t=await readFile(p,'utf8');
if(!t.includes("type === 'CS_READY'")){
 t=t.replace("async function diag(type, data = {}) {\n  try {","async function diag(type, data = {}) {\n  if (type === 'CS_READY' || type === 'CS_HELLO') return; // ruido: nao ocupa o anel\n  try {");
 await writeFile(p,t,'utf8');
}
console.log(t.includes("type === 'CS_READY'")?'filtro aplicado':'falhou');
