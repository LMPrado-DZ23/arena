import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const src = await readFile(root + '\\src\\content\\inject.js', 'utf8');
const browser = await chromium.connectOverCDP('http://127.0.0.1:9223');
const ctx = browser.contexts()[0];
const page = await ctx.newPage();
await page.goto('https://www.kimi.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(6000);
console.log('probe1', await page.evaluate(() => { window.__probe = 42; return window.__probe; }));
await page.addInitScript(() => { window.__arenaReport = (m) => (window.__reports = [...(window.__reports||[]), m]); });
let err = '';
try { await page.evaluate(`(function(){${src}})()`); } catch (e) { err = String(e.message).slice(0,120); }
console.log('injectErr', err || 'none');
console.log('listener', await page.evaluate(() => typeof window.__listener));
console.log('reportFn', await page.evaluate(() => typeof window.__arenaReport));
await page.close(); await browser.close();
