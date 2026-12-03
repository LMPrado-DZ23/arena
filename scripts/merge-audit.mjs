import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\scripts\\build-audit.mjs';
let t = await readFile(p, 'utf8');
if (!t.includes('inject-harness.json')) {
  t = t.replace("const header = `/**", `const harness = await read('inject-harness.json');
if (Array.isArray(harness)) {
  for (const row of harness) {
    if (!row.id) continue;
    const ok1 = row.first?.ok && (row.first?.text || '').length >= 2;
    const ok2 = row.second?.ok && (row.second?.text || '').length >= 2;
    audit[row.id] = {
      ...(audit[row.id] || {}),
      run: ok1 && ok2 ? 'respondeu (2 rodadas)' : ok1 ? 'respondeu (1 de 2)' : 'falhou',
      runCheckedAt: new Date().toISOString(),
      chars: (row.second?.text || row.first?.text || '').length,
      failure: ok1 && ok2 ? '' : ok1 ? 'segunda rodada falhou' : row.first?.error || 'sem captura'
    };
  }
}

const header = \`/**`);
}
await writeFile(p, t, 'utf8');
console.log('merge do harness no audit');
