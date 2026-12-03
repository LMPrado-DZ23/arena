import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
const start = t.indexOf('async function runSubmit(step, editor, prompt) {');
const endMarker = '  /**\n   * Melhor esforco: abre o menu de share e le um link de input do DOM.';
const end = t.indexOf(endMarker);
if (start < 0 || end < 0) throw new Error('nao achei runSubmit');
const replacement = `async function runSubmit(step, editor, prompt) {
    const deadline = Date.now() + Math.min(step.timeoutMs, 30000);
    const cleared = () => !editor || readEditorText(editor).trim() === '';
    let used = '';

    const waitEnabled = async (ms) => {
      const until = Date.now() + ms;
      while (Date.now() < until) {
        const button = submitButton(step.submitSelectors);
        if (button && !button.disabled && button.getAttribute('aria-disabled') !== 'true') return button;
        await sleep(250);
      }
      return null;
    };

    const attempts = [...(step.strategies.length ? step.strategies : ['button', 'enter'])];
    if (!attempts.includes('enter')) attempts.push('enter');
    if (!attempts.includes('button')) attempts.push('button');

    for (const strategy of attempts) {
      if (Date.now() > deadline) break;
      try {
        if (strategy === 'button') {
          const button = await waitEnabled(6000);
          if (!button) continue;
          button.click();
          used = 'button';
        } else if (strategy === 'enter') {
          if (!editor) continue;
          editor.focus();
          pressEnter(editor);
          used = used || 'enter';
        } else if (strategy === 'form') {
          const form = formOf(editor);
          if (!form) continue;
          if (typeof form.requestSubmit === 'function') form.requestSubmit();
          else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          used = used || 'form';
        }
      } catch {
        continue;
      }

      const waitUntil = Math.min(deadline, Date.now() + Math.max(1500, step.success.waitMs));
      while (Date.now() < waitUntil) {
        await sleep(250);
        if (submitSucceeded(step, editor) || cleared()) return { ok: true, strategy: used };
      }
    }

    if (used) return { ok: true, strategy: \`\${used} (sem confirmacao)\` };
    return { ok: false, strategy: 'none' };
  }

`;
t = t.slice(0, start) + replacement + t.slice(end);
await writeFile(p, t, 'utf8');
console.log('runSubmit reescrito');
