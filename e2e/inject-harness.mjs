/**
 * Harness do content script REAL (content/inject.js) sobre páginas logadas,
 * sem precisar instalar a extensão no perfil: injeta o arquivo na página com um
 * stub de chrome.runtime e dispara jobs CS_RUN como o background faria.
 *
 * Mede duas perguntas seguidas por plataforma, com o texto capturado.
 *
 * Uso: node e2e/inject-harness.mjs --ids=chatgpt,gemini,deepseek
 */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { PROVIDERS } from '../src/core/catalog.js';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const injectPath = join(root, 'src', 'content', 'inject.js');
const CDP = process.env.ARENA_CDP || 'http://127.0.0.1:9223';
const idsArg = process.argv.find((arg) => arg.startsWith('--ids='));
const ids = (idsArg ? idsArg.slice(6) : 'chatgpt,gemini').split(',').map((id) => id.trim());

const source = await readFile(injectPath, 'utf8');
const browser = await chromium.connectOverCDP(CDP);
const context = browser.contexts()[0];

function configFor(provider) {
  return { origin: provider.origin, steps: provider.steps, capture: provider.capture, share: provider.share };
}

const results = [];

for (const id of ids) {
  const provider = PROVIDERS.find((item) => item.id === id);
  if (!provider) {
    results.push({ id, error: 'fora do catalogo' });
    continue;
  }
  const page = await context.newPage();
  const record = { id, first: null, second: null, error: '' };
  try {
    await page.goto(provider.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(6000);

    await page.addInitScript(() => {
      window.__reports = [];
      window.__arenaReport = (message) => window.__reports.push(message);
      window.__listener = null;
      window.chrome = {
        runtime: {
          id: 'harness',
          sendMessage: (message) => {
            window.__reports.push(message);
            return Promise.resolve({ ok: true });
          },
          onMessage: {
            addListener: (fn) => {
              window.__listener = fn;
            }
          }
        }
      };
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(11000);
    await page.evaluate(`(function(){${source}})()`);
    await page.waitForTimeout(500);

    async function run(jobId, prompt) {
      const configs = { [id]: configFor(provider) };
      await page.evaluate(
        ({ jobId, prompt, configs, id }) => {
          const message = { type: 'CS_RUN', jobId, prompt, configs, limits: { captureMs: 60000, stableRounds: 3, pollMs: 1000 } };
          if (typeof window.__arenaRun === 'function') {
            window.__arenaRun(message);
            return;
          }
          const listener = window.__listener;
          if (!listener) throw new Error('listener ausente');
          listener(message, {}, () => {});
        },
        { jobId, prompt, configs, id }
      );

      const deadline = Date.now() + 150000;
      let lastStep = '';
      while (Date.now() < deadline) {
        await page.waitForTimeout(1500);
        const snapshot = await page.evaluate(() => ({
          done: (window.__reports || []).find((item) => item.type === 'CS_DONE') || null,
          step: [...(window.__reports || [])].reverse().find((item) => item.meta?.step)?.meta?.step || ''
        }));
        lastStep = snapshot.step;
        const done = snapshot.done;
        if (done) return { ok: done.ok, text: done.text || '', error: done.error || '', meta: done.meta || null };
      }
      return { ok: false, text: '', error: `timeout no CS_DONE (ultima etapa: ${lastStep || '?'})` };
    }

    record.first = await run(`job_${Date.now()}_a`, 'Explique em uma frase por que o céu é azul.');
    record.diag = await page.evaluate(() => {
      const editor = document.querySelector('div[contenteditable="true"], textarea');
      return {
        editor: String(editor?.innerText || editor?.value || '').slice(0, 60),
        turns: document.querySelectorAll('[data-message-author-role]').length,
        articles: document.querySelectorAll('article').length,
        tail: (document.body.innerText || '').trim().slice(-160)
      };
    });
    console.log('DIAG ' + JSON.stringify(record.diag));
    // Segunda pergunta em pagina recarregada (mesmo comportamento que o
    // comparador passa a ter: cada rodada com paineis novos).
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(6000);
    await page.evaluate(`(function(){${source}})()`);
    await page.waitForTimeout(400);
    record.second = await run(`job_${Date.now()}_b`, 'Explique em uma frase o que é fotossíntese.');
    results.push(record);
    console.log(
`${id}: 1ª=${record.first.ok ? 'ok' : 'falha'} (${record.first.text.length}c) meta1=${JSON.stringify(record.first.meta)} · 2ª=${record.second.ok ? 'ok' : 'falha'} (${record.second.text.length}c) meta2=${JSON.stringify(record.second.meta)} erro2="${(record.second.error||'').slice(0,90)}"`
    );
  } catch (error) {
    record.error = String(error?.message || error).slice(0, 200);
    results.push(record);
    console.log(`${id}: ERRO ${record.error}`);
  } finally {
    await page.close().catch(() => {});
  }
}

await browser.close();
let previous = [];
try {
  previous = JSON.parse(await readFile(join(root, 'docs', 'evidence', 'inject-harness.json'), 'utf8'));
} catch {
  previous = [];
}
const byId = new Map(previous.filter(Boolean).map((row) => [row.id, row]));
for (const row of results) byId.set(row.id, row);
await writeFile(join(root, 'docs', 'evidence', 'inject-harness.json'), `${JSON.stringify([...byId.values()], null, 2)}\n`, 'utf8');
const green = results.filter((row) => row.first?.ok && row.second?.ok).length;
console.log(`RESULTADO ${green}/${results.length} com duas respostas capturadas`);
