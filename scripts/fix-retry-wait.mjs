import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
if (!t.includes('tentativa extra')) {
  t = t.replace("    const element = step.action === 'waitFor'\n      ? await waitForSelector(step.selectors, step.timeoutMs)", "    let element;\n    if (step.action === 'waitFor') {\n      try {\n        element = await waitForSelector(step.selectors, step.timeoutMs);\n      } catch {\n        // aba recem-aberta: o DOM pode montar depois do primeiro job chegar\n        await sleep(2500);\n        element = await waitForSelector(step.selectors, step.timeoutMs);\n      }\n    } else {\n      element = firstVisible(step.selectors);\n    }\n    const unused = step.action === 'waitFor' ? null : null;");
  await writeFile(p, t, 'utf8');
}
console.log(t.includes('tentativa extra') ? 'retry aplicado' : 'falhou');
