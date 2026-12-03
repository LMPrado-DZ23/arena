import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\e2e\\extension.mjs';
let t = await readFile(p, 'utf8');
if (!t.includes('segunda rodada recria os paineis')) {
  t = t.replace("    pass('job iniciado'", "    const firstFrameMarked = await page.evaluate(() => {\n      const frame = document.querySelector('#panels iframe');\n      if (frame) frame.dataset.round = '1';\n      return Boolean(frame);\n    });\n    await page.fill('#prompt', 'Pergunta dois');\n    await page.click('#run');\n    await page.waitForTimeout(2500);\n    const recreated = await page.evaluate(() => {\n      const frame = document.querySelector('#panels iframe');\n      return frame ? frame.dataset.round !== '1' : false;\n    });\n    assert.ok(!firstFrameMarked || recreated, 'segunda rodada deveria recriar os paineis');\n    pass('segunda rodada recria os paineis');\n\n    pass('job iniciado'");
}
await writeFile(p, t, 'utf8');
console.log('e2e atualizado');
