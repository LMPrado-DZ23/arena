import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const i = root + '\\src\\content\\inject.js';
let t = await readFile(i, 'utf8');
if (!t.includes("step: step.action")) {
  t = t.replace("        await runStep(step, state);", "        report({ type: 'CS_PROGRESS', jobId, providerId, text: '', meta: { step: step.action } });\n        await runStep(step, state);");
  await writeFile(i, t, 'utf8');
}
const h = root + '\\e2e\\inject-harness.mjs';
let s = await readFile(h, 'utf8');
if (!s.includes("lastStep")) {
  s = s.replace("      const deadline = Date.now() + 150000;", "      const deadline = Date.now() + 150000;\n      let lastStep = '';");
  s = s.replace("        const done = await page.evaluate(() =>\n          (window.__reports || []).find((item) => item.type === 'CS_DONE')\n        );", "        const snapshot = await page.evaluate(() => ({\n          done: (window.__reports || []).find((item) => item.type === 'CS_DONE') || null,\n          step: [...(window.__reports || [])].reverse().find((item) => item.meta?.step)?.meta?.step || ''\n        }));\n        lastStep = snapshot.step;\n        const done = snapshot.done;");
  s = s.replace("return { ok: false, text: '', error: 'timeout no CS_DONE' };", "return { ok: false, text: '', error: `timeout no CS_DONE (ultima etapa: ${lastStep || '?'})` };");
  await writeFile(h, s, 'utf8');
}
console.log('instrumentacao de etapas');
