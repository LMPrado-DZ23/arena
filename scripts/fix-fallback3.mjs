import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
if (!t.includes('// 3) container mudou sem prefixo')) {
  t = t.replace("        if (!fresh) {\n          for (const candidate of candidates) {\n            const part = freshPart(candidate);\n            if (part.length > fresh.length) fresh = part;\n          }\n        }", "        if (!fresh) {\n          for (const candidate of candidates) {\n            const part = freshPart(candidate);\n            if (part.length > fresh.length) fresh = part;\n          }\n        }\n\n        // 3) container mudou sem prefixo comum (nova resposta no topo):\n        // remove o texto antigo e fica com o que sobrou.\n        if (!fresh && baselineLongest) {\n          const altered = candidates\n            .filter((candidate) => candidate && candidate !== baselineLongest)\n            .sort((a, b) => b.length - a.length)[0];\n          if (altered) fresh = altered.split(baselineLongest).join(' ').trim().slice(-600);\n        }");
}
await writeFile(p, t, 'utf8');
console.log(t.includes('// 3) container mudou') ? 'fallback 3 aplicado' : 'falhou');
