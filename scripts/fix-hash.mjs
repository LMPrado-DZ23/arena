import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\calib-tab.mjs';
let t=await readFile(p,'utf8');
t=t.replace("return {status:pan?.status,len:(pan?.text||'').length};","const text=pan?.text||'';let h=0;for(const c of text)h=(h*31+c.charCodeAt(0))%1000000007;return {status:pan?.status,len:text.length,hash:h};");
await writeFile(p,t,'utf8');
console.log('hash adicionado');
