import { chromium } from 'playwright';
const r='D:/IA-Workspace/Deepseek/projects/ai-compare-replica';
const ctx=await chromium.launchPersistentContext(r+'/.tmp/pw-profile',{headless:false,args:[`--disable-extensions-except=${r}/dist`,`--load-extension=${r}/dist`,'--no-first-run']});
const w=ctx.serviceWorkers()[0]||await ctx.waitForEvent('serviceworker',{timeout:15000});
const id=new URL(w.url()).host;
const p=await ctx.newPage();
await p.goto(`chrome-extension://${id}/ui/compare.html?providers=gemini`,{waitUntil:'domcontentloaded'});
await p.waitForTimeout(8000);
await p.evaluate(()=>{const m=document.getElementById('modelsPanel');m.removeAttribute('hidden');m.style.display='block';document.getElementById('prompt').value='Responda apenas: diag tab';});
await p.evaluate(async()=>{await chrome.storage.local.remove('diagLog');const b=document.getElementById('runTabs');b.disabled=false;b.click();});
await p.waitForTimeout(120000);
const out=await p.evaluate(async()=>{
  const {diagLog}=await chrome.storage.local.get('diagLog');
  const store=await import('/core/store.js');
  const runs=await store.listRuns();
  const run=runs[0];
  return {diag:(diagLog||[]).map(e=>e.type+(e.step?(':'+e.step):(e.href?(':'+String(e.href).slice(8,40)):''))).slice(-20), panel:run?{status:run.panels[0]?.status,len:(run.panels[0]?.text||'').length}:null};
});
console.log('OUT='+JSON.stringify(out));
await ctx.close();


