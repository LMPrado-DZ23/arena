import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const c = root + '\\src\\core\\catalog.js';
let t = await readFile(c, 'utf8');
t = t.replace("steps: chatSteps(['textarea', 'div[contenteditable=\"true\"]'], ['button[type=\"submit\"]']),", "steps: chatSteps(['.tiptap.ProseMirror', 'div[contenteditable=\"true\"]', 'textarea'], ['button[aria-label*=\"Send message\" i]', 'button[aria-label*=\"Send\" i]', 'button[type=\"submit\"]']),");
await writeFile(c, t, 'utf8');

const i = root + '\\src\\content\\inject.js';
let s = await readFile(i, 'utf8');
const marker = 'function submitButton(selectors) {';
if (!s.includes(marker)) throw new Error('submitButton nao encontrado');
const generic = `function submitButton(selectors) {
    const found = firstVisible(selectors);
    if (found) return found;

    // Reserva: muitos sites nao usam type=submit nem o seletor do catalogo.
    const candidates = [...document.querySelectorAll('button, [role="button"]')].filter((el) => {
      const label = \`\${el.getAttribute('aria-label') || ''} \${el.getAttribute('data-testid') || ''} \${el.textContent || ''}\`.toLowerCase();
      return /(^|\\s)(send|enviar|submit)(\\s|$)/.test(label) && !el.disabled;
    });
    return candidates.find((el) => el.getBoundingClientRect().height > 10) || null;
  }

  function submitButtonLegacy(selectors) {`;
s = s.replace(marker, generic);
await writeFile(i, s, 'utf8');
console.log('arena + reserva de botao aplicadas');
