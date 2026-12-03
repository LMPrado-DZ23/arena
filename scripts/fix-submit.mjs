import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
const before = "    return { ok: false, strategy: used || 'none' };";
const after = "    // Enviou mas o site nao deu sinal claro de confirmacao: segue para a\n    // captura em vez de abortar. Quem decide se houve resposta e a captura.\n    if (used) return { ok: true, strategy: `${used} (sem confirmacao)` };\n    return { ok: false, strategy: 'none' };";
if (!t.includes(before)) throw new Error('return nao encontrado');
t = t.replace(before, after);
await writeFile(p, t, 'utf8');
console.log('submit permissivo aplicado');
