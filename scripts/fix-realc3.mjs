import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\real-capture.mjs';
let t = await readFile(p, 'utf8');
t = t.replace("  return { runId: '', status: 'timeout', text: '', error: 'sem conclusão em 130s' };", "  const runs = await listRuns(page);\n  const last = runs[0];\n  const panel = (last?.panels || []).find((item) => item.providerId === providerId);\n  const pages = page.context().pages().map((item) => item.url()).filter((url) => url.startsWith('http'));\n  return { runId: last?.id || '', status: 'timeout', text: '', error: `sem conclusão | painel=${panel?.status || '?'} | abas=${pages.join(' , ').slice(0, 200)}` };");
await writeFile(p, t, 'utf8');
console.log('diagnostico adicionado');
