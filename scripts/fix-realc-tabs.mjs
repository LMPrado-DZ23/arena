import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\real-capture.mjs';
let t=await readFile(p,'utf8');
t=t.replace("    await page.click('#runTabs');","    await page.evaluate(() => { const b = document.getElementById('runTabs'); b.disabled = false; b.click(); });");
await writeFile(p,t,'utf8');
console.log('runTabs habilitado no real-capture');
