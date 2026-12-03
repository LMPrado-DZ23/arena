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
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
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
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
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
    "runCheckedAt": "2026-12-03T02:43:57.641Z",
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
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
    "chars": 292,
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
    "run": "falhou",
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
    "chars": 0,
    "failure": "sem captura"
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
    "note": ""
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
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
    "chars": 0,
    "failure": "sem captura"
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
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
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
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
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
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
    "chars": 158,
    "failure": ""
  },
  "zai": {
    "iframe": "vazio",
    "iframeCheckedAt": "2026-12-02T23:25:56.064Z",
    "composer": true,
    "siteStatus": "composer-ok",
    "siteCheckedAt": "2026-12-02T21:45:33.767Z",
    "note": "",
    "run": "respondeu (1 de 2)",
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
    "chars": 28,
    "failure": "segunda rodada falhou"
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
    "runCheckedAt": "2026-12-03T02:43:57.643Z",
    "chars": 0,
    "failure": "waitFor: elemento nao encontrado"
  }
};
