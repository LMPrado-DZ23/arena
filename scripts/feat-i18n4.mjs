import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
await writeFile(root + '\\src\\ui\\i18n-boot.js', `import { getSettings } from '../core/store.js';
import { applyTranslations } from '../core/i18n.js';

const settings = await getSettings();
applyTranslations(document, settings.locale || 'pt-BR');
`, 'utf8');

const i = root + '\\src\\core\\i18n.js';
let t = await readFile(i, 'utf8');
if (!t.includes('exportJson')) {
  t = t.replace("    askPlaceholder: 'Digite sua pergunta…'", "    askPlaceholder: 'Digite sua pergunta…',\n    exportJson: 'Exportar JSON',\n    clear: 'Limpar',\n    close: 'Fechar'");
  t = t.replace("    askPlaceholder: 'Type your question…'", "    askPlaceholder: 'Type your question…',\n    exportJson: 'Export JSON',\n    clear: 'Clear',\n    close: 'Close'");
  t = t.replace("    askPlaceholder: 'Escribe tu pregunta…'", "    askPlaceholder: 'Escribe tu pregunta…',\n    exportJson: 'Exportar JSON',\n    clear: 'Limpiar',\n    close: 'Cerrar'");
  await writeFile(i, t, 'utf8');
}

for (const page of ['history', 'tasks', 'timeline']) {
  const p = `${root}\\src\\ui\\${page}.html`;
  let h = await readFile(p, 'utf8');
  if (!h.includes('i18n-boot.js')) {
    h = h.replace('</body>', '    <script type="module" src="i18n-boot.js"></script>\n  </body>');
    h = h.replace('>Histórico</h1>', ' data-i18n="history">Histórico</h1>');
    h = h.replace('>Tarefas agendadas</h1>', ' data-i18n="tasks">Tarefas agendadas</h1>');
    h = h.replace('>Linha do tempo</h1>', ' data-i18n="timeline">Linha do tempo</h1>');
    h = h.replace('>Exportar JSON</button>', ' data-i18n="exportJson">Exportar JSON</button>');
    h = h.replace('>Limpar</button>', ' data-i18n="clear">Limpar</button>');
    h = h.replace('>Fechar</button>', ' data-i18n="close">Fechar</button>');
    await writeFile(p, h, 'utf8');
  }
}
console.log('i18n nas demais telas');
