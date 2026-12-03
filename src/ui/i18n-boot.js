import { getSettings } from '../core/store.js';
import { applyTranslations } from '../core/i18n.js';

const settings = await getSettings();
applyTranslations(document, settings.locale || 'pt-BR');
