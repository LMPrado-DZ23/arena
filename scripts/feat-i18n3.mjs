import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const i = root + '\\src\\core\\i18n.js';
let t = await readFile(i, 'utf8');
if (!t.includes('recommend')) {
  t = t.replace("    settingsTitle: 'Configurações'", "    settingsTitle: 'Configurações',\n    recommend: 'Recomendar',\n    favorites: 'Favoritos',\n    askPlaceholder: 'Digite sua pergunta…'");
  t = t.replace("    settingsTitle: 'Settings'", "    settingsTitle: 'Settings',\n    recommend: 'Recommend',\n    favorites: 'Favorites',\n    askPlaceholder: 'Type your question…'");
  t = t.replace("    settingsTitle: 'Ajustes'", "    settingsTitle: 'Ajustes',\n    recommend: 'Recomendar',\n    favorites: 'Favoritos',\n    askPlaceholder: 'Escribe tu pregunta…'");
  await writeFile(i, t, 'utf8');
}
const h = root + '\\src\\ui\\home.html';
let html = await readFile(h, 'utf8');
html = html.replace('>Configurações</a>', ' data-i18n="settingsTitle">Configurações</a>');
html = html.replace('>Histórico</a>', ' data-i18n="history">Histórico</a>');
html = html.replace('>Tarefas agendadas</a>', ' data-i18n="tasks">Tarefas agendadas</a>');
html = html.replace('>Busca remota</a>', ' data-i18n="remote">Busca remota</a>');
html = html.replace('>Recomendar</a>', ' data-i18n="recommend">Recomendar</a>');
html = html.replace('id="prompt"', 'data-i18n-placeholder="promptPlaceholder" id="prompt"');
await writeFile(h, html, 'utf8');
const j = root + '\\src\\ui\\home.js';
let js = await readFile(j, 'utf8');
if (!js.includes('core/i18n.js')) {
  js = js.replace("const $ = (id) => document.getElementById(id);", "import { applyTranslations } from '../core/i18n.js';\n\nconst $ = (id) => document.getElementById(id);");
  js = js.replace("  renderProviders();", "  applyTranslations(document, settings.locale || 'pt-BR');\n  renderProviders();");
  await writeFile(j, js, 'utf8');
}
console.log('home i18n');
