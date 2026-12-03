import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const src = await readFile(root + '\\src\\content\\inject.js', 'utf8');
const browser = await chromium.connectOverCDP('http://127.0.0.1:9223');
const ctx = browser.contexts()[0];
const page = await ctx.newPage();
await page.addInitScript(() => {
  window.__errors = [];
  window.addEventListener('error', (event) => window.__errors.push(String(event.message).slice(0, 160)));
  window.addEventListener('unhandledrejection', (event) => window.__errors.push('rej:' + String(event.reason).slice(0, 160)));
});
await page.goto('https://www.kimi.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(6000);
let err = '';
try { await page.evaluate(`(function(){${src}})()`); } catch (e) { err = String(e.message).slice(0, 160); }
console.log('injectErr:', err || 'none');
console.log('windowErrors:', JSON.stringify(await page.evaluate(() => window.__errors)));
console.log('seam:', await page.evaluate(() => typeof window.__arenaRun));
await page.close(); await browser.close();
