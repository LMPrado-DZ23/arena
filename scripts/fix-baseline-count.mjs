import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t = await readFile(p, 'utf8');
t = t.replace("      const baselineSet = new Set(baselineList);", "      const baselineSet = new Set(baselineList);\n      const baselineCount = baselineList.length;");
t = t.replace("        let fresh = '';\n        for (const candidate of readCandidates(config.capture || {})) {\n          const part = freshPart(candidate);\n          if (part.length > fresh.length) fresh = part;\n        }", "        const candidates = readCandidates(config.capture || {}).map((value) => String(value || '').trim());\n        let fresh = '';\n        // 1) mensagens que passaram a existir depois do envio (ordem do DOM)\n        for (const candidate of candidates.slice(baselineCount)) {\n          if (candidate.length > fresh.length) fresh = candidate;\n        }\n        // 2) mesmo container cresceu: isola o trecho novo\n        if (!fresh) {\n          for (const candidate of candidates) {\n            const part = freshPart(candidate);\n            if (part.length > fresh.length) fresh = part;\n          }\n        }");
await writeFile(p, t, 'utf8');
console.log(t.includes('baselineCount') ? 'ok' : 'falhou');
