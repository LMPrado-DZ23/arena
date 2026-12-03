/**
 * Depura o envio dentro do iframe real: lê o campo, digita, aciona o botão e
 * mostra o que aconteceu (texto do campo, botões, novos elementos).
 */
import { mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const dist = join(root, 'dist');
const profile = join(root, '.tmp', 'debug-arena');
const provider = process.argv.find((a) => a.startsWith('--id='))?.slice(5) || 'arena';

await rm(profile, { recursive: true, force: true });
await mkdir(profile, { recursive: true });

const ctx = await chromium.launchPersistentContext(profile, {
  headless: false,
  viewport: { width: 1400, height: 900 },
  args: [`--disable-extensions-except=${dist}`, `--load-extension=${dist}`, '--no-first-run']
});
const w = ctx.serviceWorkers()[0] || (await ctx.waitForEvent('serviceworker', { timeout: 20000 }));
const id = new URL(w.url()).host;
const page = await ctx.newPage();
await page.goto(`chrome-extension://${id}/ui/compare.html?providers=${provider}`, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(9000);

const frame = page.frames().find((f) => f.url().includes(provider === 'arena' ? 'arena.ai' : provider));
if (!frame) {
  console.log('sem frame para ' + provider + ' | frames: ' + page.frames().map((f) => f.url()).join(', '));
  await ctx.close();
  process.exit(0);
}

const before = await frame.evaluate(() => {
  const editors = [...document.querySelectorAll('textarea, [contenteditable="true"]')].map((el) => ({
    tag: el.tagName,
    cls: String(el.className).slice(0, 60),
    text: String(el.innerText || el.value || '').slice(0, 40),
    h: el.getBoundingClientRect().height
  }));
  return { editors, title: document.title, bodyLen: document.body.innerText.trim().length };
});
console.log('ANTES', JSON.stringify(before).slice(0, 500));

const typed = await frame.evaluate(() => {
  const visible = (el) => el.getBoundingClientRect().height > 10;
  const editors = [...document.querySelectorAll('textarea, [contenteditable="true"]')].filter(visible);
  const target = editors[editors.length - 1];
  if (!target) return { ok: false };
  target.focus();
  if (target.tagName === 'TEXTAREA') {
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set;
    setter ? setter.call(target, 'Responda apenas: teste123') : (target.value = 'Responda apenas: teste123');
  } else {
    const sel = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(target);
    sel.removeAllRanges();
    sel.addRange(range);
    if (!document.execCommand('insertText', false, 'Responda apenas: teste123')) target.textContent = 'Responda apenas: teste123';
  }
  target.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: 'Responda apenas: teste123' }));
  return { ok: true, tag: target.tagName };
});
console.log('DIGITOU', JSON.stringify(typed));

await frame.waitForTimeout(1000);
const afterType = await frame.evaluate(() => {
  const buttons = [...document.querySelectorAll('button, [role="button"]')]
    .filter((el) => el.getBoundingClientRect().height > 10)
    .map((el) => ({
      label: (el.getAttribute('aria-label') || '').slice(0, 40),
      testid: (el.getAttribute('data-testid') || '').slice(0, 40),
      disabled: el.disabled || el.getAttribute('aria-disabled') === 'true'
    }))
    .slice(0, 20);
  const editors = [...document.querySelectorAll('textarea, [contenteditable="true"]')].map((el) => String(el.innerText || el.value || '').slice(0, 40));
  return { buttons, editors };
});
console.log('BOTOES', JSON.stringify(afterType).slice(0, 700));

await ctx.close();
