import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const i = root + '\\src\\content\\inject.js';
let s = await readFile(i, 'utf8');
s = s.replace('if (stable >= stableRounds && best.length >= 12) break;', 'if (stable >= stableRounds && best.length >= 2) break;');
s = s.replace('if (best.length < 12) {', 'if (best.length < 2) {');
await writeFile(i, s, 'utf8');

const h = root + '\\e2e\\inject-harness.mjs';
let t = await readFile(h, 'utf8');
t = t.replace("'Responda apenas: alfa'", "'Explique em uma frase por que o céu é azul.'");
t = t.replace("'Responda apenas: beta'", "'Explique em uma frase o que é fotossíntese.'");
await writeFile(h, t, 'utf8');
console.log('limiar 2 + prompts longos');
