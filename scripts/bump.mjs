import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
for (const rel of ['manifest.json', 'package.json']) {
  const p = `${root}\\${rel}`;
  const t = await readFile(p, 'utf8');
  await writeFile(p, t.replace('"version": "0.9.1"', '"version": "0.9.2"'), 'utf8');
}
console.log('versao 0.9.2');
