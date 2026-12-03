/**
 * Internacionalização. pt-BR é a referência; en e es precisam ter as mesmas chaves.
 * Textos aplicados via data-i18n (textContent) e data-i18n-placeholder.
 */

export const LOCALES = {
  'pt-BR': {
    appName: 'Arena',
    compare: 'Comparar',
    promptPlaceholder: 'Digite sua pergunta…',
    models: 'Modelos',
    tasks: 'Tarefas agendadas',
    timeline: 'Linha do tempo',
    remote: 'Busca remota',
    history: 'Histórico',
    options: 'Configurações',
    geo: 'GEO',
    attach: 'Anexar arquivo',
    emptyFavorites: 'Nenhum favorito ainda',
    language: 'Idioma',
    providersTitle: 'Plataformas', apiKeyTitle: 'Chave do modelo', accountTitle: 'Conta', settingsTitle: 'Configurações'
  },
  en: {
    appName: 'Arena',
    compare: 'Compare',
    promptPlaceholder: 'Type your question…',
    models: 'Models',
    tasks: 'Scheduled tasks',
    timeline: 'Timeline',
    remote: 'Remote search',
    history: 'History',
    options: 'Settings',
    geo: 'GEO',
    attach: 'Attach file',
    emptyFavorites: 'No favorites yet',
    language: 'Language',
    providersTitle: 'Platforms', apiKeyTitle: 'Model key', accountTitle: 'Account', settingsTitle: 'Settings'
  },
  es: {
    appName: 'Arena',
    compare: 'Comparar',
    promptPlaceholder: 'Escribe tu pregunta…',
    models: 'Modelos',
    tasks: 'Tareas programadas',
    timeline: 'Línea de tiempo',
    remote: 'Búsqueda remota',
    history: 'Historial',
    options: 'Ajustes',
    geo: 'GEO',
    attach: 'Adjuntar archivo',
    emptyFavorites: 'Aún no hay favoritos',
    language: 'Idioma',
    providersTitle: 'Plataformas', apiKeyTitle: 'Clave del modelo', accountTitle: 'Cuenta', settingsTitle: 'Ajustes'
  }
};

export const SUPPORTED = Object.keys(LOCALES);

export function normalizeLocale(value) {
  const raw = String(value || '').toLowerCase();
  if (raw.startsWith('en')) return 'en';
  if (raw.startsWith('es')) return 'es';
  return 'pt-BR';
}

export function translate(key, locale = 'pt-BR') {
  const table = LOCALES[normalizeLocale(locale)] || LOCALES['pt-BR'];
  return table[key] ?? LOCALES['pt-BR'][key] ?? key;
}

export function applyTranslations(root, locale) {
  if (!root) return;
  for (const node of root.querySelectorAll('[data-i18n]')) {
    node.textContent = translate(node.dataset.i18n, locale);
  }
  for (const node of root.querySelectorAll('[data-i18n-placeholder]')) {
    node.setAttribute('placeholder', translate(node.dataset.i18nPlaceholder, locale));
  }
  for (const node of root.querySelectorAll('[data-i18n-title]')) {
    node.setAttribute('title', translate(node.dataset.i18nTitle, locale));
  }
}
