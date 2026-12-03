import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const p = root + '\\src\\core\\i18n.js';
let t = await readFile(p, 'utf8');
const add = { pt: "providersTitle: 'Plataformas', apiKeyTitle: 'Chave do modelo', accountTitle: 'Conta', settingsTitle: 'Configurações'", en: "providersTitle: 'Platforms', apiKeyTitle: 'Model key', accountTitle: 'Account', settingsTitle: 'Settings'", es: "providersTitle: 'Plataformas', apiKeyTitle: 'Clave del modelo', accountTitle: 'Cuenta', settingsTitle: 'Ajustes'" };
if (!t.includes('providersTitle')) {
  t = t.replace("    language: 'Idioma'", "    language: 'Idioma',\n    " + add.pt);
  t = t.replace("    language: 'Language'", "    language: 'Language',\n    " + add.en);
  t = t.replace("    language: 'Idioma'\n  }\n};", "    language: 'Idioma',\n    " + add.es + "\n  }\n};");
  await writeFile(p, t, 'utf8');
}
const o = root + '\\src\\ui\\options.html';
let h = await readFile(o, 'utf8');
if (!h.includes('data-i18n="providersTitle"')) {
  h = h.replace('<h2>Plataformas</h2>', '<h2 data-i18n="providersTitle">Plataformas</h2>');
  h = h.replace('<h2>Chave do modelo</h2>', '<h2 data-i18n="apiKeyTitle">Chave do modelo</h2>');
  h = h.replace('<h2>Conta</h2>', '<h2 data-i18n="accountTitle">Conta</h2>');
}
await writeFile(o, h, 'utf8');
console.log('i18n ampliado');
