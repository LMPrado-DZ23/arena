import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const b = root + '\\src\\background.js';
let t = await readFile(b, 'utf8');

t = t.replace("async function createJob(text, ids) {", "const jobFiles = new Map();\n\nasync function createJob(text, ids, file = null) {");
t = t.replace("  state.jobs[id] = { id, prompt: text, createdAt: Date.now(), panels, status: 'running' };", "  state.jobs[id] = { id, prompt: text, createdAt: Date.now(), panels, status: 'running' };\n  if (file && file.dataBase64) jobFiles.set(id, file);");
t = t.replace("      prompt: job.prompt,\n      configs,", "      prompt: job.prompt,\n      file: jobFiles.get(job.id) || null,\n      configs,");
t = t.replace("        const job = await createJob(message.prompt, message.providerIds);", "        const job = await createJob(message.prompt, message.providerIds, message.file);");
// HELLO leva o anexo tambem
t = t.replace("            prompt: job.prompt,", "            prompt: job.prompt,\n            file: jobFiles.get(job.id) || null,");

await writeFile(b, t, 'utf8');

const i = root + '\\src\\content\\inject.js';
let s = await readFile(i, 'utf8');
if (!s.includes('async function attachPayload')) {
  const helper = `
  async function attachPayload(file) {
    const input = document.querySelector('input[type="file"]');
    if (!input || !file?.dataBase64) return false;
    try {
      const binary = atob(file.dataBase64);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
      const blob = new Blob([bytes], { type: file.type || 'application/octet-stream' });
      const transfer = new DataTransfer();
      transfer.items.add(new File([blob], file.name || 'anexo', { type: blob.type }));
      input.files = transfer.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    } catch {
      return false;
    }
  }
`;
  s = s.replace("  async function runJob(job) {", helper + "\n  async function runJob(job) {");
  s = s.replace("      for (const step of config.steps || []) {\n        await runStep(step, state);\n      }", "      let attached = false;\n\n      for (const step of config.steps || []) {\n        if (step.action === 'submit' && job.file && !attached) {\n          attached = await attachPayload(job.file);\n          if (!attached) state.warnings.push('site sem campo de arquivo');\n        }\n        await runStep(step, state);\n      }");
}
await writeFile(i, s, 'utf8');
console.log('background + inject atualizados');
