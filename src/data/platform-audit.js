/**
 * Resultado dos testes reais por plataforma (gerado por scripts/build-audit.mjs).
 * Campo ausente = não testado. Não existe "funcional" sem medição.
 */
export const PLATFORM_AUDIT = {
  "chatgpt": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "respondeu (2 rodadas)",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 147,
    "failure": ""
  },
  "gemini": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "respondeu (2 rodadas)",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 161,
    "failure": ""
  },
  "grok": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "falhou",
    "runCheckedAt": "2026-12-03T03:09:42.137Z",
    "chars": 0,
    "failure": "sem resposta utilizavel (best=0, baseline=0, cands=0)"
  },
  "claude": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": false,
    "siteStatus": "login-required",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "deepseek": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": false,
    "siteStatus": "challenge",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "respondeu (2 rodadas)",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 287,
    "failure": ""
  },
  "dots": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": false,
    "siteStatus": "login-required",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "doubao": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": false,
    "siteStatus": "login-required",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "metaso": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "respondeu (2 rodadas)",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 107,
    "failure": ""
  },
  "yiyan": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "yuanbao": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "arena": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "falhou",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 0,
    "failure": "sem resposta utilizavel (best=0, baseline=0, cands=1)"
  },
  "nanoai": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": false,
    "siteStatus": "unreachable",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "chatglm": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": false,
    "siteStatus": "challenge",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "kimi": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "falhou",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 0,
    "failure": "timeout no CS_DONE (ultima etapa: ?)"
  },
  "qianwen": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "qwen": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "falhou",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 0,
    "failure": "sem resposta utilizavel (best=0, baseline=10, cands=5)"
  },
  "zhida": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": false,
    "siteStatus": "login-required",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "xiaohongshu": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "copilot": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": false,
    "siteStatus": "login-required",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "perplexity": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "respondeu (2 rodadas)",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 194,
    "failure": ""
  },
  "poe": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": false,
    "siteStatus": "login-required",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "respondeu (2 rodadas)",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 156,
    "failure": ""
  },
  "zai": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "falhou",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 0,
    "failure": "sem resposta utilizavel (best=0, baseline=17, cands=2)"
  },
  "mistral": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": ""
  },
  "minimax": {
    "iframe": "ok",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "falhou",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 0,
    "failure": "waitFor: elemento nao encontrado"
  },
  "lmarena": {
    "run": "falhou",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 0,
    "failure": "timeout no CS_DONE (ultima etapa: ?)"
  },
  "huggingchat": {
    "run": "falhou",
    "runCheckedAt": "2026-12-03T03:09:42.139Z",
    "chars": 0,
    "failure": "timeout no CS_DONE (ultima etapa: ?)"
  }
};
