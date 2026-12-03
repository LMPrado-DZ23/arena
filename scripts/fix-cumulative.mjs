import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';

// harness acumula resultados por id
const h = root + '\\e2e\\inject-harness.mjs';
let t = await readFile(h, 'utf8');
t = t.replace("await writeFile(join(root, 'docs', 'evidence', 'inject-harness.json'), `${JSON.stringify(results, null, 2)}\\n`, 'utf8');", "let previous = [];\ntry {\n  previous = JSON.parse(await readFile(join(root, 'docs', 'evidence', 'inject-harness.json'), 'utf8'));\n} catch {\n  previous = [];\n}\nconst byId = new Map(previous.filter(Boolean).map((row) => [row.id, row]));\nfor (const row of results) byId.set(row.id, row);\nawait writeFile(join(root, 'docs', 'evidence', 'inject-harness.json'), `${JSON.stringify([...byId.values()], null, 2)}\\n`, 'utf8');");
await writeFile(h, t, 'utf8');

// status aceita variantes
const s = root + '\\src\\core\\platform-status.js';
let u = await readFile(s, 'utf8');
u = u.replace("const connection = audit.run === 'respondeu' ? 'responde e captura'", "const connection = String(audit.run || '').startsWith('respondeu') ? 'responde e captura'");
await writeFile(s, u, 'utf8');
console.log('acumulado + status');
