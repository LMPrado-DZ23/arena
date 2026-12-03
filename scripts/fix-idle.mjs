import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
if (!t.includes('async function waitForIdle')) {
  const helper = `
  // Espera o site parar de gerar antes de enviar de novo. Sem isso, o segundo
  // clique cai no botao "parar" e a nova pergunta nunca e enviada.
  async function waitForIdle(maxMs = 45000) {
    const stopSelectors = [
      'button[data-testid="stop-button"]',
      'button[aria-label*="Stop" i]',
      'button[aria-label*="Parar" i]',
      'button[aria-label*="Cancelar" i]',
      '[class*="result-streaming"]',
      '[data-testid*="stop"]'
    ];
    const until = Date.now() + maxMs;
    while (Date.now() < until) {
      const busy = stopSelectors.some((selector) => {
        try {
          return [...document.querySelectorAll(selector)].some((el) => el.getBoundingClientRect().height > 8);
        } catch {
          return false;
        }
      });
      if (!busy) return true;
      await sleep(800);
    }
    return false;
  }
`;
  t = t.replace("  async function runJob(job) {", helper + "\n  async function runJob(job) {");
  t = t.replace("      const baselineList = readCandidates(config.capture || {})", "      await waitForIdle();\n\n      const baselineList = readCandidates(config.capture || {})");
}
await writeFile(p, t, 'utf8');
console.log(t.includes('waitForIdle()') ? 'idle aplicado' : 'falhou');
