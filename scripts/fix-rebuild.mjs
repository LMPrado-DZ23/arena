import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const p = root + '\\src\\ui\\compare.js';
let t = await readFile(p, 'utf8');
if (!t.includes('Recriando os painéis')) {
  t = t.replace("  for (const provider of providers) renderPanel(provider.id, { status: 'pending', text: '', error: '' });\n  renderLiveSummary();", "  // Rodada nova comeca com paineis novos: sites como ChatGPT ficam em estado\n  // \"gerando\" e engoliam o segundo envio quando reaproveitavamos o iframe.\n  if (state.jobId) {\n    setStatus('Recriando os painéis para a próxima pergunta…');\n    buildPanels();\n    await new Promise((resolve) => setTimeout(resolve, 1400));\n  }\n\n  for (const provider of providers) renderPanel(provider.id, { status: 'pending', text: '', error: '' });\n  renderLiveSummary();");
}
await writeFile(p, t, 'utf8');
console.log(t.includes('Recriando os painéis') ? 'compare atualizado' : 'falhou');
