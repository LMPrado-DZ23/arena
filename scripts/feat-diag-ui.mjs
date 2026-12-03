import { readFile, writeFile } from 'node:fs/promises';
const r='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
let h=await readFile(r+'\\src\\ui\\options.html','utf8');
if(!h.includes('diagButton')){
 h=h.replace('<div class="topbar-actions">','<div class="topbar-actions">\n        <button id="diagButton" type="button" class="ghost">Diagnóstico</button>');
 h=h.replace('</main>','  <pre id="diagOutput" class="output" hidden></pre>\n    </main>');
 await writeFile(r+'\\src\\ui\\options.html',h,'utf8');
}
let j=await readFile(r+'\\src\\ui\\options.js','utf8');
if(!j.includes('diagButton')){
 j=j.replace("  fillProviders();","  $('diagButton').addEventListener('click', async () => {\n    const { diagLog } = await chrome.storage.local.get('diagLog');\n    const out = $('diagOutput');\n    out.hidden = false;\n    out.textContent = JSON.stringify(diagLog || [], null, 2);\n  });\n\n  fillProviders();");
 await writeFile(r+'\\src\\ui\\options.js',j,'utf8');
}
console.log('diag ui ok');
