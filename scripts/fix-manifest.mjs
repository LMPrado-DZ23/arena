import { readFile, writeFile } from 'node:fs/promises';
const p = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\manifest.json';
const m = JSON.parse(await readFile(p, 'utf8'));
m.host_permissions = [...new Set(m.host_permissions.map((p) => (p.endsWith('/*') ? p : `${p.replace(/\/$/, '')}/*`)))];
m.description = 'Arena: 40 IAs lado a lado, automação declarativa, captura e análise com a sua chave.';
m.name = 'Arena';
await writeFile(p, `${JSON.stringify(m, null, 2)}\n`, 'utf8');
console.log('host_permissions:', m.host_permissions.length, '| todos com /*:', m.host_permissions.every((p) => p.endsWith('/*')));
