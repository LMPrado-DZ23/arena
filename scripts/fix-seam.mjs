import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const i = root + '\\src\\content\\inject.js';
let t = await readFile(i, 'utf8');
if (!t.includes('__arenaRun')) {
  t = t.replace("  chrome.runtime.onMessage.addListener(", "  try {\n    window.__arenaRun = runJob;\n  } catch {\n    /* pagina pode congelar window */\n  }\n\n  if (!chrome?.runtime?.onMessage?.addListener) return;\n\n  chrome.runtime.onMessage.addListener(");
  await writeFile(i, t, 'utf8');
}
const h = root + '\\e2e\\inject-harness.mjs';
let s = await readFile(h, 'utf8');
if (!s.includes('__arenaRun')) {
  s = s.replace("          const listener = window.__listener;\n          if (!listener) throw new Error('listener ausente');\n          listener({ type: 'CS_RUN', jobId, prompt, configs, limits: { captureMs: 60000, stableRounds: 3, pollMs: 1000 } }, {}, () => {});", "          const message = { type: 'CS_RUN', jobId, prompt, configs, limits: { captureMs: 60000, stableRounds: 3, pollMs: 1000 } };\n          if (typeof window.__arenaRun === 'function') {\n            window.__arenaRun(message);\n            return;\n          }\n          const listener = window.__listener;\n          if (!listener) throw new Error('listener ausente');\n          listener(message, {}, () => {});");
  await writeFile(h, s, 'utf8');
}
console.log('seam __arenaRun aplicado');
