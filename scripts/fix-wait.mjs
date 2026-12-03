import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\inject-harness.mjs';
let t = await readFile(p, 'utf8');
t = t.replace("    await page.reload({ waitUntil: 'domcontentloaded' });\n    await page.waitForTimeout(6000);", "    await page.reload({ waitUntil: 'domcontentloaded' });\n    await page.waitForTimeout(11000);");
await writeFile(p, t, 'utf8');
console.log('espera maior apos reload');
