/**
 * Exercita o caminho REAL da extensÃ£o (compare.html + content script) e mede
 * duas perguntas seguidas por plataforma. LÃª o resultado do IndexedDB, que Ã© o
 * mesmo dado que o painel mostra.
 *
 * Uso: node e2e/real-capture.mjs --ids=arena,metaso [--headed]
 */

import { mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const dist = join(root, 'dist');
const profile = process.env.ARENA_PROFILE || join(root, '.tmp', 'real-capture-profile');
const idsArg = process.argv.find((arg) => arg.startsWith('--ids='));
const ids = (idsArg ? idsArg.slice(6) : 'arena,metaso').split(',').map((id) => id.trim()).filter(Boolean);

await rm(profile, { recursive: true, force: true });
await mkdir(profile, { recursive: true });

const context = await chromium.launchPersistentContext(profile, {
  headless: false,
  viewport: { width: 1400, height: 900 },
  args: [`--disable-extensions-except=${dist}`, `--load-extension=${dist}`, '--no-first-run', '--disable-features=Translate']
});

const worker = context.serviceWorkers()[0] || (await context.waitForEvent('serviceworker', { timeout: 20000 }));
const extensionId = new URL(worker.url()).host;

async function listRuns(page) {
  return page.evaluate(async () => {
    const store = await import('/core/store.js');
    return store.listRuns();
  });
}

const USE_TABS = process.argv.includes('--tabs');

async function ask(page, providerId, prompt, knownIds) {
  await page.fill('#prompt', prompt);
  if (USE_TABS) {
    await page.evaluate(() => { document.getElementById('modelsPanel').hidden = false; });
    await page.evaluate(() => { const b = document.getElementById('runTabs'); b.disabled = false; b.click(); });
  } else {
    await page.click('#run');
  }
  const deadline = Date.now() + 200000;
  while (Date.now() < deadline) {
    await page.waitForTimeout(2000);
    const runs = await listRuns(page);
    const fresh = runs.find((run) => !knownIds.has(run.id));
    if (!fresh) continue;
    const panel = (fresh.panels || []).find((item) => item.providerId === providerId);
    if (!panel) continue;
    if ((panel.status === 'done' && (panel.text || '').length >= 2) || panel.status === 'error') {
      return { runId: fresh.id, status: panel.status, text: panel.text || '', error: panel.error || '' };
    }
  }
  return { runId: '', status: 'timeout', text: '', error: 'sem conclusÃ£o em 130s' };
}

const results = [];
try {
  for (const providerId of ids) {
    const page = await context.newPage();
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text().slice(0, 160));
    });
    await page.goto(`chrome-extension://${extensionId}/ui/compare.html?providers=${providerId}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(6000);

    const known = new Set();
    const first = await ask(page, providerId, 'Responda apenas: alfa', known);
    if (first.runId) known.add(first.runId);
    const second = first.status === 'done' ? await ask(page, providerId, 'Responda apenas: beta', known) : null;

    results.push({ providerId, first, second, errors: errors.slice(0, 3) });
    console.log(
      `${providerId}: 1Âª=${first.status} (${first.text.length}c) 2Âª=${second ? `${second.status} (${second.text.length}c)` : '-'}` +
        (first.error ? ` erro="${first.error.slice(0, 60)}"` : '')
    );
    await page.close().catch(() => {});
  }
} finally {
  await context.close();
}

const out = join(root, 'docs', 'evidence', 'real-capture.json');
await import('node:fs/promises').then(({ writeFile }) => writeFile(out, `${JSON.stringify(results, null, 2)}\n`, 'utf8'));
const ok = results.filter((row) => row.first.status === 'done' && (row.first.text || '').length >= 2 && row.second?.status === 'done' && (row.second.text || '').length >= 2).length;
console.log(`RESULTADO ${ok}/${results.length} com duas respostas capturadas`);





