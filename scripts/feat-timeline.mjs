import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const h = root + '\\src\\ui\\compare.html';
let html = await readFile(h, 'utf8');
html = html.replace('<a id="openTimeline" class="ghost" href="timeline.html" target="_blank" rel="noopener">Linha do tempo</a>', '<button id="openTimelineBtn" type="button" class="ghost">Linha do tempo</button>');
if (!html.includes('timelineDialog')) {
  html = html.replace('    <dialog id="historyDialog"', '    <dialog id="timelineDialog" aria-labelledby="timelineTitle">\n      <div class="dialog-head">\n        <h2 id="timelineTitle">Linha do tempo</h2>\n        <button id="closeTimeline" type="button" class="ghost">Fechar</button>\n      </div>\n      <div id="timelineList" class="history-list"></div>\n    </dialog>\n\n    <dialog id="historyDialog"');
}
await writeFile(h, html, 'utf8');

const j = root + '\\src\\ui\\compare.js';
let js = await readFile(j, 'utf8');
if (!js.includes("openTimelineBtn")) {
  js = js.replace("  $('openOptions').addEventListener", "  $('openTimelineBtn').addEventListener('click', async () => {\n    const runs = await listRuns();\n    const host = $('timelineList');\n    host.replaceChildren(\n      ...runs.slice(0, 40).map((run) => {\n        const row = document.createElement('div');\n        row.className = 'history-item';\n        const answered = (run.panels || []).filter((panel) => panel.status === 'done').length;\n        const when = new Date(run.createdAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });\n        row.textContent = `${when} · ${String(run.prompt || '').slice(0, 70)} · ${answered}/${(run.panels || []).length} respostas`;\n        return row;\n      })\n    );\n    $('timelineDialog').showModal();\n  });\n  $('closeTimeline').addEventListener('click', () => $('timelineDialog').close());\n\n  $('openOptions').addEventListener");
}
await writeFile(j, js, 'utf8');
console.log('timeline embutida adicionada');
