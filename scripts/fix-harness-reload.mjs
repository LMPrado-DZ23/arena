import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\inject-harness.mjs';
let t = await readFile(p, 'utf8');
t = t.replace("    record.second = await run(`job_${Date.now()}_b`, 'Explique em uma frase o que é fotossíntese.');", "    // Segunda pergunta em pagina recarregada (mesmo comportamento que o\n    // comparador passa a ter: cada rodada com paineis novos).\n    await page.reload({ waitUntil: 'domcontentloaded' });\n    await page.waitForTimeout(6000);\n    await page.evaluate(`(function(){${source}})()`);\n    await page.waitForTimeout(400);\n    record.second = await run(`job_${Date.now()}_b`, 'Explique em uma frase o que é fotossíntese.');");
await writeFile(p, t, 'utf8');
console.log('harness recarrega entre rodadas');
