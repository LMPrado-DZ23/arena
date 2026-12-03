# Limitações e o que não foi testado

Este arquivo existe para o relatório não mentir por omissão.

## Não testado (precisa de você)

1. **Automação em site real com conta logada.** O E2E carrega a extensão e monta as
   telas, mas não envia pergunta em nenhuma plataforma. Isso exige sessão logada em
   cada uma das 24 e é onde os seletores vão falhar primeiro.
2. **Chamada real ao provedor de análise.** Os três protocolos estão testados por
   unidade (URL, headers, corpo, parsing de SSE), não contra a API de verdade �?" exige
   a sua chave.
3. **Persistência em IndexedDB dentro do navegador.** `mergeRuns`, export e sanitização
   têm teste; gravar/ler uma execução real não foi exercitado no E2E.
4. **Modo "abrir em abas".** O caminho existe (`mode: "tabs"` + `CS_HELLO`), não foi
   exercitado ponta a ponta.
5. **Fallback de iframe em 12 s.** Implementado, não observado no E2E (as páginas
   reais carregam ou bloqueiam antes do limite).
6. **Acessibilidade formal.** Há labels, foco visível e `aria-live`, mas nenhuma
   varredura com axe foi rodada.

## Limitações de produto

- **Sem captura de link público (share).** O relatório de referência mostra que o
  alvo fazia isso; aqui não foi implementado para não clicar em botões de terceiros
  sem supervisão.
- **Sem agendador, sem e-mail, sem pagamento, sem sync em nuvem.** São recursos de
  servidor; este projeto é 100% local por decisão (ver `docs/arquitetura.md`).
- **Sem config remota.** Corrigir um seletor exige novo build.
- **Sem i18n.** UI em pt-BR.
- **Seletores:** 15 de 24 foram verificados por sonda automatizada na página pública
  (`docs/evidence/site-verification.json`, 2026-12-02). Os outros 9 batem em login, captcha
  ou domínio fora do ar — não é seletor errado, é acesso. Ver a lista no JSON.

## Riscos conhecidos

| Risco | Efeito | Contorno |
|---|---|---|
| Seletor mudou no site | painel fica `error` com "campo de texto não encontrado" | editar `core/catalog.js` e rebuildar |
| Site exige login em aba de topo | iframe não renderiza | botão "Abrir em aba" |
| CAPTCHA / detecção de automação | envio falha silenciosamente | usar menos plataformas por vez |
| Resposta longa truncada | análise perde o final | teto de 6.000 caracteres por painel |
| Termos de uso das plataformas | conta pode ser restringida | usar as que você já usa normalmente |

## Escopo de garantia

O que está verde é o que foi executado: 45 testes de unidade, build determinístico e
E2E 16/16 em Chromium real. Qualquer coisa além disso está marcada como `NOT_TESTED`
na matriz, não como "pronto".

## Estado da calibração em 2026-12-03

**Verificadas com duas respostas capturadas (medido, não declarado):**
ChatGPT, Gemini, DeepSeek, Poe, Perplexity, Metaso — 6 de 40.

**Bloqueios e motivo:**

| Plataforma | Motivo |
|---|---|
| Grok | página exige login (print em `docs/evidence/calib-grok.png`) |
| Qwen | confirmação de idade bloqueia antes do envio |
| Arena | envia e recebe 403 dentro do iframe; em aba cheia não monta conversa |
| Kimi, LMArena | injeção do content script roda, mas o job disparado pelo harness não reporta; o instrumento de teste (injeção externa) não serve para essas páginas |
| Demais 30 | nunca testadas |

**Como destravar:** rodar a extensão real no perfil de teste (o `chrome.runtime` é nativo e a instrumentação passa a valer). O Chrome bloqueia `--load-extension` por linha de comando desde a versão 137, então a instalação precisa ser feita pelo diálogo "Carregar sem compactação" em `chrome://extensions`, no perfil que já tem as sessões.

**O que este documento não diz:** que o produto está 10/10. Ele não está — a cobertura de calibração é 6 de 40 e a aprovação ponta a ponta não foi feita.
### Atualização 2026-12-03 — modo aba provado

O modo aba passou a abrir a aba e capturar: Gemini logado devolveu **196 caracteres** em uma rodada
(`docs/evidence/tab-capture-gemini.json`). Correções que destravaram: `openProviderTabs` usava variável
indefinida, guarda de frame rejeitava `frameId` ausente, `CS_HELLO` virou retry de 30 s e o botão
"Abrir em abas" precisava estar habilitado.

O que falta: o teste canônico (`real-capture --tabs`) precisa esperar e ler uma única vez (hoje conclui
cedo e reporta 0). Cobertura segue 7 de 40; aprovação ponta a ponta não realizada.
