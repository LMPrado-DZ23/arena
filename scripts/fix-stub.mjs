import { readFile, writeFile } from 'node:fs/promises';
const root = 'D:\\IA-Workspace\\Deepseek\\projects\\ai-compare-replica';
const h = root + '\\e2e\\inject-harness.mjs';
let s = await readFile(h, 'utf8');
if (!s.includes('configurable: false')) {
  s = s.replace("      window.chrome = {", "      const runtimeStub = {");
  s = s.replace("      };\n    });", "      };\n      const chromeObj = window.chrome || {};\n      try {\n        Object.defineProperty(chromeObj, 'runtime', { value: runtimeStub, configurable: false, writable: false });\n      } catch {\n        chromeObj.runtime = runtimeStub;\n      }\n      try {\n        Object.defineProperty(window, 'chrome', { value: chromeObj, configurable: false, writable: false });\n      } catch {\n        window.chrome = chromeObj;\n      }\n    });");
  await writeFile(h, s, 'utf8');
}
const i = root + '\\src\\content\\inject.js';
let t = await readFile(i, 'utf8');
if (!t.includes('function report(message) {\n    try {')) {
  t = t.replace("function report(message) {", "function report(message) {\n    try {");
  t = t.replace("    chrome.runtime.sendMessage(message).catch(() => {});\n  }", "      chrome.runtime.sendMessage(message).catch(() => {});\n    } catch {\n      /* runtime indisponivel nesta pagina */\n    }\n  }");
  await writeFile(i, t, 'utf8');
}
console.log('stub endurecido + report protegido');
