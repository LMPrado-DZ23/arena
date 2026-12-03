import { chromium } from 'playwright';
import { cp, rm } from 'node:fs/promises';
const src='D:/IA-Workspace/Deepseek/projects/ai-compare-replica/.tmp/chrome-profile';
const dst='D:/IA-Workspace/Deepseek/projects/ai-compare-replica/.tmp/pw-profile';
await rm(dst,{recursive:true,force:true});
try{ await cp(src,dst,{recursive:true,filter:(p)=>/Network|Local State|Cookies|Local Storage|Preferences/.test(p)}); }catch(e){ console.log('copy',String(e.message).slice(0,80)); }
try{
 const ctx=await chromium.launchPersistentContext(dst,{headless:false,args:['--disable-extensions-except=D:/IA-Workspace/Deepseek/projects/ai-compare-replica/dist','--load-extension=D:/IA-Workspace/Deepseek/projects/ai-compare-replica/dist','--no-first-run']});
 const w=ctx.serviceWorkers()[0]||await ctx.waitForEvent('serviceworker',{timeout:15000});
 console.log('EXT_ID='+new URL(w.url()).host);
 const p=await ctx.newPage(); await p.goto('https://chatgpt.com/',{waitUntil:'domcontentloaded',timeout:45000}); await p.waitForTimeout(5000);
 console.log('chatgpt body='+(await p.evaluate(()=>document.body.innerText.trim().length)));
 await ctx.close();
}catch(e){ console.log('FAIL '+String(e.message).slice(0,140)); }
