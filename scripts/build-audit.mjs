/**
 * Gera src/data/platform-audit.js a partir das evidências reais de teste.
 * Nada aqui é otimista: o que não foi medido fica "não testado".
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const evidence = join(root, 'docs', 'evidence');

const read = async (name) => {
  try {
    return JSON.parse(await readFile(join(evidence, name), 'utf8'));
  } catch {
    return null;
  }
};

const embed = await read('embed-matrix.json');
const runs = await read('automation-validation.json');
const sites = await read('site-verification.json');

const audit = {};

if (embed?.checkedAt) {
  for (const row of embed.results || []) {
    audit[row.id] = {
      ...(audit[row.id] || {}),
      iframe: row.status === 'embeds' ? 'ok' : row.status === 'blocked' ? 'bloqueado' : 'vazio',
      iframeCheckedAt: embed.checkedAt
    };
  }
}

const siteList = Array.isArray(sites) ? sites : sites?.results || [];
for (const row of siteList) {
  const id = row.id || row.provider;
  if (!id) continue;
  audit[id] = {
    ...(audit[id] || {}),
    composer: row.status === 'composer-ok',
    siteStatus: row.status,
    siteCheckedAt: sites.checkedAt || null,
    note: row.note || ''
  };
}

if (runs?.checkedAt) {
  for (const row of runs.results || []) {
    audit[row.id] = {
      ...(audit[row.id] || {}),
      run: row.status === 'answered' ? 'respondeu' : row.status === 'sent-no-answer' ? 'enviou sem captura' : row.status,
      runCheckedAt: runs.checkedAt,
      chars: row.chars || 0,
      failure: row.status === 'answered' ? '' : row.notes?.join('; ') || row.status
    };
  }
}

const harness = await read('inject-harness.json');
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

const header = `/**
 * Resultado dos testes reais por plataforma (gerado por scripts/build-audit.mjs).
 * Campo ausente = não testado. Não existe "funcional" sem medição.
 */
export const PLATFORM_AUDIT = `;

await writeFile(
  join(root, 'src', 'data', 'platform-audit.js'),
  `${header}${JSON.stringify(audit, null, 2)};\n`,
  'utf8'
);

console.log(`auditoria: ${Object.keys(audit).length} plataformas com alguma medição`);
