import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const p = root + '\\src\\ui\\compare.js';
let t = await readFile(p, 'utf8');

// estado do anexo
t = t.replace("  ready: new Set(),\n  tabMode: new Set(),", "  ready: new Set(),\n  tabMode: new Set(),\n  attachFile: null,");

// ciclo de layout 1,2,3,4,6,9
t = t.replace("    const next = ((state.settings.layoutCols || 3) % 4) + 1;", "    const cycle = [1, 2, 3, 4, 6, 9];\n    const index = cycle.indexOf(state.settings.layoutCols || 3);\n    const next = cycle[(index + 1) % cycle.length];");

// resumo ao vivo
if (!t.includes('function renderLiveSummary')) {
  const helper = `
function renderLiveSummary() {
  const host = $('liveSummary');
  if (!host) return;
  const entries = [...state.panels.entries()];
  if (!entries.length) {
    host.hidden = true;
    return;
  }
  const done = entries.filter(([, panel]) => panel.status === 'done').length;
  const failed = entries.filter(([, panel]) => panel.status === 'error').length;
  host.hidden = false;
  host.replaceChildren(
    ...entries.map(([id, panel]) => {
      const provider = PROVIDERS.find((item) => item.id === id);
      const dot = document.createElement('span');
      dot.className = 'dot ' + (panel.status === 'done' ? 'done' : panel.status === 'error' ? 'bad' : panel.status === 'pending' || panel.status === 'capturing' ? 'run' : '');
      const label = document.createElement('span');
      label.className = 'p';
      label.append(dot, document.createTextNode(provider?.name || id));
      return label;
    }),
    (() => {
      const totals = document.createElement('span');
      totals.className = 'p';
      totals.textContent = \`\${done} de \${entries.length} responderam\${failed ? \` · \${failed} falharam\` : ''}\`;
      return totals;
    })()
  );
}
`;
  t = t.replace("function setStatus(", helper + "\nfunction setStatus(");
}

// atualiza resumo quando o job muda e ao montar paineis
t = t.replace("  for (const provider of providers) renderPanel(provider.id, { status: 'pending', text: '', error: '' });", "  for (const provider of providers) renderPanel(provider.id, { status: 'pending', text: '', error: '' });\n  renderLiveSummary();");

// envia o arquivo junto
t = t.replace("    providerIds: providers.map((provider) => provider.id),\n    tabProviderIds: [...state.tabMode],", "    providerIds: providers.map((provider) => provider.id),\n    tabProviderIds: [...state.tabMode],\n    file: state.attachFile,");

// listeners do clipe
t = t.replace("  $('modelsToggle').addEventListener('click', () => {", "  $('attach').addEventListener('click', () => $('fileInput').click());\n  $('fileInput').addEventListener('change', async (event) => {\n    const file = event.target.files?.[0];\n    if (!file) return;\n    if (file.size > 5 * 1024 * 1024) {\n      setStatus('Arquivo acima de 5 MB não é suportado.', 'error');\n      return;\n    }\n    const buffer = await file.arrayBuffer();\n    const bytes = new Uint8Array(buffer);\n    let binary = '';\n    for (const byte of bytes) binary += String.fromCharCode(byte);\n    state.attachFile = { name: file.name, type: file.type || 'application/octet-stream', size: file.size, dataBase64: btoa(binary) };\n    const label = $('fileName');\n    label.hidden = false;\n    label.textContent = file.name;\n    setStatus(\`Anexo pronto: \${file.name}\`);\n  });\n\n  $('modelsToggle').addEventListener('click', () => {");

await writeFile(p, t, 'utf8');
console.log('compare.js atualizado');
