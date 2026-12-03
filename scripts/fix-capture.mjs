import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
const before = `    const text = readEditorText(editor);
    if (step.success.whenEditorEmpty && text.trim() === '') return true;
    if (step.success.whenEditorCleared && text.trim() === '') return true;
    return false;`;
const after = `    const text = readEditorText(editor);

    // Reserva universal: praticamente todo chat limpa o campo ao enviar.
    // Sem isso, sites cujo seletor de confirmacao nao existe falham com
    // "envio nao confirmado" mesmo tendo enviado.
    if (editor && text.trim() === '') return true;
    if (!editor && step.success.whenEditorEmpty) return true;
    return false;`;
if (!t.includes(before)) throw new Error('bloco submitSucceeded nao encontrado');
t = t.replace(before, after);
t = t.replace('if (stable >= stableRounds && best.length >= 24) break;', 'if (stable >= stableRounds && best.length >= 12) break;');
t = t.replace("if (best.length < 24) {", "if (best.length < 12) {");
await writeFile(p, t, 'utf8');
console.log('inject ajustado');
