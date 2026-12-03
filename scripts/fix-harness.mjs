import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\inject-harness.mjs';
let t = await readFile(p, 'utf8');
t = t.replace("    await page.addScriptTag({ content: source });", "    await page.evaluate(`(function(){${source}})()`);");
t = t.replace("    record.first = await run(", "    record.first = await run(");
await writeFile(p, t, 'utf8');
console.log('injeção via evaluate');
