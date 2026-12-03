import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\real-capture.mjs';
let t = await readFile(p, 'utf8');
t = t.replace("  await page.click(USE_TABS ? '#runTabs' : '#run');", "  if (USE_TABS) {\n    await page.click('#modelsToggle');\n    await page.waitForTimeout(250);\n    await page.click('#runTabs');\n  } else {\n    await page.click('#run');\n  }");
await writeFile(p, t, 'utf8');
console.log('ok');
