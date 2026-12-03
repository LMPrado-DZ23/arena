import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
const before = `        // 1) a mensagem mais recente que nao existia antes (fim do DOM)
        for (let index = candidates.length - 1; index >= 0; index -= 1) {
          const candidate = candidates[index];
          if (candidate.length < 2) continue;
          if (baselineSet.has(candidate)) continue;
          fresh = candidate;
          break;
        }`;
const after = `        // 1) o maior texto novo (a resposta inteira, nao um rotulo curto)
        for (const candidate of candidates) {
          if (candidate.length < 2) continue;
          if (baselineSet.has(candidate)) continue;
          if (candidate.length > fresh.length) fresh = candidate;
        }`;
if (!t.includes('o maior texto novo')) {
  t = t.replace(before, after);
  if (!t.includes('o maior texto novo')) throw new Error('bloco nao encontrado');
  await writeFile(p, t, 'utf8');
}
console.log('captura prefere o maior texto novo');
