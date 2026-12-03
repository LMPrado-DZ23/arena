import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\inject-harness.mjs';
let t = await readFile(p, 'utf8');
t = t.replace("    record.first = await run(`job_${Date.now()}_a`, 'Responda apenas: alfa');", "    record.first = await run(`job_${Date.now()}_a`, 'Responda apenas: alfa');\n    record.diag = await page.evaluate(() => {\n      const editor = document.querySelector('div[contenteditable=\"true\"], textarea');\n      return {\n        editor: String(editor?.innerText || editor?.value || '').slice(0, 60),\n        turns: document.querySelectorAll('[data-message-author-role]').length,\n        articles: document.querySelectorAll('article').length,\n        tail: (document.body.innerText || '').trim().slice(-160)\n      };\n    });\n    console.log('DIAG ' + JSON.stringify(record.diag));");
await writeFile(p, t, 'utf8');
console.log('ok');
