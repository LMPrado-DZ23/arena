import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\extension.mjs';
let t = await readFile(p, 'utf8');
if (!t.includes("anexo disponivel")) {
  t = t.replace("    const frames = await page.locator('#panels iframe').count();", "    await page.waitForSelector('#attach', { timeout: 5000 });\n    const fileInputHidden = await page.locator('#fileInput').isHidden();\n    assert.ok(fileInputHidden, 'input de arquivo deveria ficar oculto');\n    pass('anexo disponivel no comparador');\n\n    const frames = await page.locator('#panels iframe').count();");
}
if (!t.includes("resumo ao vivo")) {
  t = t.replace("    pass('painel saiu de ociosa'", "    const summaryText = await page.locator('#liveSummary').textContent();\n    assert.ok(/responderam/.test(summaryText || ''), `resumo ao vivo inesperado: ${summaryText}`);\n    pass('resumo ao vivo atualizado');\n\n    pass('painel saiu de ociosa'");
}
await writeFile(p, t, 'utf8');
console.log('e2e atualizado');
