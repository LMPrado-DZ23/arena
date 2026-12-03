import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
const before = `        const candidates = readCandidates(config.capture || {}).map((value) => String(value || '').trim());
        let fresh = '';
        // 1) mensagens que passaram a existir depois do envio (ordem do DOM)
        for (const candidate of candidates.slice(baselineCount)) {
          if (candidate.length > fresh.length) fresh = candidate;
        }
        // 2) mesmo container cresceu: isola o trecho novo
        if (!fresh) {
          for (const candidate of candidates) {
            const part = freshPart(candidate);
            if (part.length > fresh.length) fresh = part;
          }
        }`;
const after = `        const candidates = readCandidates(config.capture || {}).map((value) => String(value || '').trim());
        let fresh = '';

        // 1) a mensagem mais recente que nao existia antes (fim do DOM)
        for (let index = candidates.length - 1; index >= 0; index -= 1) {
          const candidate = candidates[index];
          if (candidate.length < 2) continue;
          if (baselineSet.has(candidate)) continue;
          fresh = candidate;
          break;
        }

        // 2) mesmo container cresceu: isola o trecho novo
        if (!fresh) {
          for (const candidate of candidates) {
            const part = freshPart(candidate);
            if (part.length > fresh.length) fresh = part;
          }
        }`;
if (!t.includes('a mensagem mais recente que nao existia antes')) {
  t = t.replace(before, after);
  if (!t.includes('a mensagem mais recente')) throw new Error('bloco nao encontrado');
}
await writeFile(p, t, 'utf8');
console.log('captura prefere a mensagem mais recente');
