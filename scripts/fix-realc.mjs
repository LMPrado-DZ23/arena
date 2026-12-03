import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\real-capture.mjs';
let t = await readFile(p, 'utf8');
t = t.replace("async function ask(page, providerId, prompt, knownIds) {\n  await page.fill('#prompt', prompt);\n  await page.click('#run');", "const USE_TABS = process.argv.includes('--tabs');\n\nasync function ask(page, providerId, prompt, knownIds) {\n  await page.fill('#prompt', prompt);\n  await page.click(USE_TABS ? '#runTabs' : '#run');");
await writeFile(p, t, 'utf8');
console.log('flag --tabs adicionada');
