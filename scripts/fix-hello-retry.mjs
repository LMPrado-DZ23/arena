import { readFile, writeFile } from 'node:fs/promises';
const p='D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica\\src\\content\\inject.js';
let t=await readFile(p,'utf8');
const old=`  chrome.runtime.sendMessage({ type: 'CS_HELLO', href: window.location.href }, (response) => {
    if (chrome.runtime.lastError || !response?.job) return;
    runJob(response.job);
  });`;
const neu=`  let helloAttempts = 0;
  const askForJob = () => {
    helloAttempts += 1;
    chrome.runtime.sendMessage({ type: 'CS_HELLO', href: window.location.href }, (response) => {
      if (!chrome.runtime.lastError && response?.job) {
        runJob(response.job);
        return;
      }
      if (helloAttempts < 15) setTimeout(askForJob, 2000);
    });
  };
  askForJob();`;
if(t.includes(old)){ t=t.replace(old,neu); await writeFile(p,t,'utf8'); console.log('retry HELLO'); } else console.log('padrao nao encontrado');
