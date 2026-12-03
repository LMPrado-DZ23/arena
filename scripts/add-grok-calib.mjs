import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\calibrate.mjs';
let t = await readFile(p, 'utf8');
if (!t.includes("id: 'grok'")) {
  t = t.replace("const sites = [", "const sites = [\n  { id: 'grok', url: 'https://grok.com/' },");
}
await writeFile(p, t, 'utf8');
console.log('grok adicionado ao calibrate');
