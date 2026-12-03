/**
 * Por que a segunda pergunta nao entra? Testa a escrita no editor duas vezes
 * na mesma pagina e mostra o texto do campo antes/depois de cada tentativa.
 */
import { chromium } from 'playwright';

const CDP = process.env.ARENA_CDP || 'http://127.0.0.1:9223';
const browser = await chromium.connectOverCDP(CDP);
const context = browser.contexts()[0];
const page = await context.newPage();

const typeOnce = async (text) =>
  page.evaluate((value) => {
    const visible = (el) => el.getBoundingClientRect().height > 10;
    const editors = [...document.querySelectorAll('textarea, div[contenteditable="true"]')].filter(visible);
    const target = editors[editors.length - 1];
    if (!target) return { ok: false, reason: 'sem editor' };
    const read = () => String(target.innerText || target.value || '');
    target.focus();
    const before = read();
    if (target.tagName === 'TEXTAREA') {
      const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set;
      setter ? setter.call(target, value) : (target.value = value);
    } else {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      selection.removeAllRanges();
      selection.addRange(range);
      const inserted = document.execCommand('insertText', false, value);
      if (!inserted) target.textContent = value;
    }
    target.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: value }));
    return { ok: true, before: before.slice(0, 30), after: read().slice(0, 40), tag: target.tagName };
  }, text);

try {
  await page.goto('https://chatgpt.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(7000);

  console.log('T1', JSON.stringify(await typeOnce('Pergunta numero um sobre o mar')));
  await page.waitForTimeout(500);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(25000);

  console.log('T2', JSON.stringify(await typeOnce('Pergunta numero dois sobre o ceu')));
  await page.waitForTimeout(800);
  console.log('T2depois', JSON.stringify(await page.evaluate(() => {
    const editors = [...document.querySelectorAll('textarea, div[contenteditable="true"]')].filter((el) => el.getBoundingClientRect().height > 10);
    const target = editors[editors.length - 1];
    return { text: String(target?.innerText || target?.value || '').slice(0, 60) };
  })));
} finally {
  await page.close().catch(() => {});
  await browser.close();
}
