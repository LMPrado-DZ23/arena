import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
const lines=(await readFile(p,'utf8')).split('\n');
const kept=lines.filter((l)=>!l.includes('const unused = step.action') && l.trim()!==': firstVisible(step.selectors);');
await writeFile(p,kept.join('\n'),'utf8');
console.log('linhas removidas:', lines.length-kept.length);
