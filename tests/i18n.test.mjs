import test from 'node:test';
import assert from 'node:assert/strict';

import { LOCALES, SUPPORTED, normalizeLocale, translate, applyTranslations } from '../src/core/i18n.js';

test('pt-BR, en e es têm exatamente as mesmas chaves', () => {
  const base = Object.keys(LOCALES['pt-BR']).sort();
  for (const locale of SUPPORTED) {
    assert.deepEqual(Object.keys(LOCALES[locale]).sort(), base, `chaves divergentes em ${locale}`);
  }
});

test('normalizeLocale reconhece variantes', () => {
  assert.equal(normalizeLocale('pt-BR'), 'pt-BR');
  assert.equal(normalizeLocale('pt'), 'pt-BR');
  assert.equal(normalizeLocale('en-US'), 'en');
  assert.equal(normalizeLocale('ES'), 'es');
  assert.equal(normalizeLocale('fr'), 'pt-BR');
});

test('translate cai para pt-BR quando a chave não existe no idioma', () => {
  assert.equal(translate('compare', 'en'), 'Compare');
  assert.equal(translate('inexistente', 'en'), 'inexistente');
  assert.equal(translate('compare', 'fr'), 'Comparar');
});

test('applyTranslations troca texto, placeholder e título', () => {
  const nodes = [
    { dataset: { i18n: 'compare' }, textContent: 'x' },
    { dataset: { i18nPlaceholder: 'promptPlaceholder' }, setAttribute: (name, value) => { nodes[1].placeholder = value; } },
    { dataset: { i18nTitle: 'attach' }, setAttribute: (name, value) => { nodes[2].title = value; } }
  ];
  const root = { querySelectorAll: (selector) => (selector === '[data-i18n]' ? [nodes[0]] : selector === '[data-i18n-placeholder]' ? [nodes[1]] : [nodes[2]]) };
  applyTranslations(root, 'es');
  assert.equal(nodes[0].textContent, 'Comparar');
  assert.equal(nodes[1].placeholder, 'Escribe tu pregunta…');
  assert.equal(nodes[2].title, 'Adjuntar archivo');
});
