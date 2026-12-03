import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t=await readFile(p,'utf8');
const old="        if (sender?.frameId !== 0) {";
const neu="        if (typeof sender?.frameId === 'number' && sender.frameId !== 0) {";
if(t.includes(old)){ t=t.replace(old,neu); await writeFile(p,t,'utf8'); console.log('guarda ajustada'); } else console.log('padrao nao encontrado');
