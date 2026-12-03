import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';

// compare.html: marcas de traducao
let h = await readFile(root + '\\src\\ui\\compare.html', 'utf8');
if (!h.includes('data-i18n-placeholder="promptPlaceholder"')) {
  h = h.replace('<input id="prompt" type="text" placeholder="Digite sua pergunta…" />', '<input id="prompt" type="text" placeholder="Digite sua pergunta…" data-i18n-placeholder="promptPlaceholder" />');
  h = h.replace('<button id="run" type="submit" class="bar-run">Comparar</button>', '<button id="run" type="submit" class="bar-run" data-i18n="compare">Comparar</button>');
  h = h.replace('<button id="openTimelineBtn" type="button" class="ghost">Linha do tempo</button>', '<button id="openTimelineBtn" type="button" class="ghost" data-i18n="timeline">Linha do tempo</button>');
}
await writeFile(root + '\\src\\ui\\compare.html', h, 'utf8');

// compare.js: aplica no init
let c = await readFile(root + '\\src\\ui\\compare.js', 'utf8');
if (!c.includes("from '../core/i18n.js'")) {
  c = c.replace("import { BRAND }", "import { applyTranslations } from '../core/i18n.js';\nimport { BRAND }");
  c = c.replace("  fillTemplates();", "  fillTemplates();\n  applyTranslations(document, state.settings.locale || 'pt-BR');");
}
await writeFile(root + '\\src\\ui\\compare.js', c, 'utf8');

// options.html: seletor de idioma
let o = await readFile(root + '\\src\\ui\\options.html', 'utf8');
if (!o.includes('id="localeSelect"')) {
  o = o.replace('<div class="topbar-actions">', '<div class="topbar-actions">\n        <label class="ghost" for="localeSelect" data-i18n="language">Idioma</label>\n        <select id="localeSelect">\n          <option value="pt-BR">Português (BR)</option>\n          <option value="en">English</option>\n          <option value="es">Español</option>\n        </select>');
}
await writeFile(root + '\\src\\ui\\options.html', o, 'utf8');

// options.js: aplica e salva
let oj = await readFile(root + '\\src\\ui\\options.js', 'utf8');
if (!oj.includes('localeSelect')) {
  oj = oj.replace("import { BRAND }", "import { applyTranslations, normalizeLocale } from '../core/i18n.js';\nimport { BRAND }");
  oj = oj.replace("  fillProviders();", "  applyTranslations(document, settings.locale || 'pt-BR');\n  const localeSelect = $('localeSelect');\n  if (localeSelect) {\n    localeSelect.value = normalizeLocale(settings.locale || 'pt-BR');\n    localeSelect.addEventListener('change', async () => {\n      settings = await saveSettings({ locale: normalizeLocale(localeSelect.value) });\n      applyTranslations(document, settings.locale);\n    });\n  }\n\n  fillProviders();");
}
await writeFile(root + '\\src\\ui\\options.js', oj, 'utf8');

// store: locale padrao
let s = await readFile(root + '\\src\\core\\store.js', 'utf8');
if (!s.includes('locale:')) {
  s = s.replace('  iframeMode: true,', "  iframeMode: true,\n  locale: 'pt-BR',");
  s = s.replace('    iframeMode: source.iframeMode !== false,', "    iframeMode: source.iframeMode !== false,\n    locale: ['pt-BR', 'en', 'es'].includes(source.locale) ? source.locale : 'pt-BR',");
}
await writeFile(root + '\\src\\core\\store.js', s, 'utf8');
console.log('i18n aplicado em compare/options/store');
