import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\background.js';
let t = await readFile(p, 'utf8');
if (!t.includes('async function diag(')) {
  const helper = `
/** Anel de diagnóstico: últimos 20 eventos relevantes do fluxo de job. */
async function diag(type, data = {}) {
  try {
    const { diagLog } = await chrome.storage.local.get('diagLog');
    const list = Array.isArray(diagLog) ? diagLog : [];
    list.push({ at: Date.now(), type, ...data });
    await chrome.storage.local.set({ diagLog: list.slice(-20) });
  } catch {
    /* diagnóstico nunca derruba o fluxo */
  }
}
`;
  t = t.replace("async function createJob(", helper + "\nasync function createJob(");
  t = t.replace("      case 'CS_READY': {", "      case 'CS_READY': {\n        diag('CS_READY', { href: String(message.href || '').slice(0, 120), composer: Boolean(message.hasComposer), len: Number(message.contentLen) || 0 });");
  t = t.replace("      case 'CS_HELLO': {", "      case 'CS_HELLO': {\n        diag('CS_HELLO', { href: String(message.href || '').slice(0, 120) });");
  t = t.replace("        const job = await createJob(message.prompt, message.providerIds, message.file);", "        const job = await createJob(message.prompt, message.providerIds, message.file);\n        diag('RUN_ALL', { jobId: job.id, ids: message.providerIds, tabs: message.tabProviderIds || [] });");
  await writeFile(p, t, 'utf8');
}
console.log(t.includes('async function diag(') ? 'diag aplicado' : 'falhou');
