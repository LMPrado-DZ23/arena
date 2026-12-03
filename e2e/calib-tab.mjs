import { chromium } from 'playwright';
const r='D:/IA-Workspace/Deepseek/projects/ai-compare-replica';
const ctx=await chromium.launchPersistentContext(r+'/.tmp/pw-profile',{headless:false,args:[`--disable-extensions-except=${r}/dist`,`--load-extension=${r}/dist`,'--no-first-run']});
const w=ctx.serviceWorkers()[0]||await ctx.waitForEvent('serviceworker',{timeout:15000});
const id=new URL(w.url()).host;
const p=await ctx.newPage();
await p.goto(`chrome-extension://${id}/ui/compare.html?providers='+(process.argv.find(a=>a.startsWith('--id='))?.slice(5)||'gemini')+'`,{waitUntil:'domcontentloaded'});
await p.waitForTimeout(8000);
const run=async(q)=>{await p.evaluate((prompt)=>{const m=document.getElementById('modelsPanel');m.removeAttribute('hidden');document.getElementById('prompt').value=prompt;const b=document.getElementById('runTabs');b.disabled=false;b.click();},q);await p.waitForTimeout(110000);return p.evaluate(async()=>{const s=await import('/core/store.js');const runs=await s.listRuns();const pan=runs[0]?.panels?.[0];const text=pan?.text||'';let h=0;for(const c of text)h=(h*31+c.charCodeAt(0))%1000000007;return {status:pan?.status,len:text.length,hash:h};});};
const a=await run('Explique em uma frase por que o ceu e azul');
console.log('A='+JSON.stringify(a));
const b=await run('Explique em uma frase o que e fotossintese');
console.log('B='+JSON.stringify(b));
await ctx.close();

