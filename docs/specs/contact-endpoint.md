# SDD — Endpoint de contato na borda (`POST /api/contact`)

- **Status:** Aprovado
- **Contexto:** o projeto Supabase usado pelo formulário de contato foi removido
  (`410 Project removed`). O site passa a não depender de nenhum backend externo.
- **Data:** 2026-11-03

---

## 1. Problema

O formulário da home era o **único** recurso do site ligado a um backend
(`supabase.functions.invoke('send-contact-email')`). Com o projeto removido, enviar
mensagem falha e o visitante vê erro.

## 2. Decisão

Mover o envio para a borda: `POST /api/contact` no Worker `wwwfigcodes`, com entrega
via **API transacional da Brevo**. A escolha da Brevo é baseada em evidência da própria
zona DNS (`brevo1/brevo2._domainkey`, `brevo-code`, DMARC `rua@dmarc.brevo.com`).

Alternativas descartadas:

| Alternativa | Por quê não |
|---|---|
| Manter Supabase Edge Function | exige recriar projeto + tabelas + RLS para um único endpoint |
| SMTP direto no Worker | Workers não expõem socket SMTP de forma suportada/estável |
| `mailto:` no navegador | péssima conversão, sem confirmação ao cliente, expõe e-mail a scrapers |

## 3. Contrato

`POST /api/contact` · `Content-Type: application/json` · corpo ≤ 16 KB.

```json
{ "name": "Ana", "email": "ana@exemplo.com", "message": "...", "personType": "pf", "website": "" }
```

| Campo | Regra |
|---|---|
| `name` | 2–120 chars, trim |
| `email` | e-mail válido, ≤ 254 chars |
| `message` | 10–4000 chars |
| `personType` | `pf` \| `pj` |
| `website` | **honeypot** — deve estar vazio; preenchido ⇒ 202 sem enviar |

### Respostas

| Situação | Status | `code` |
|---|---|---|
| Enviado | 202 | — (`{"status":"accepted"}`) |
| Honeypot preenchido | 202 | — (resposta idêntica, sem envio) |
| Payload inválido | 400 | `invalid_payload` |
| `Content-Type` ≠ json | 415 | `unsupported_media_type` |
| Corpo > 16 KB | 413 | `payload_too_large` |
| Mais de 5 envios/10 min por IP | 429 | `rate_limited` (+ `Retry-After`) |
| Provider não configurado | 503 | `server_misconfigured` |
| Provider falhou/timeout | 502 | `email_delivery_failed` |

`400` não devolve a lista de campos (evita enumeração de regras); devolve `invalid_payload`.

## 4. Segurança

- **Sem relay aberto:** destinatários vêm de env (`CONTACT_TO`, `CONTACT_FROM`), nunca do corpo.
- **Honeypot** + **rate limit** (5/10 min por `CF-Connecting-IP`) contra spam.
- **Cap de corpo** antes do parse e limite de tamanho por campo (injeção de payload gigante).
- **Timeout** de 8s por chamada ao provider; falha vira 502 sanitizado.
- **Logs** sem PII: `requestId`, `route`, `status`, `durationMs` — nunca nome/e-mail/mensagem.
- **Injeção de header**: `replyTo` do visitante é validado por schema de e-mail e nunca
  entra em `subject` sem escape (subject usa apenas o nome, truncado e sem `\r\n`).
- Nenhum segredo no bundle: `BREVO_API_KEY` é secret do Worker.

## 5. Configuração

| Variável | Escopo | Sensível |
|---|---|---|
| `BREVO_API_KEY` | `wrangler secret put` | **sim** |
| `CONTACT_TO` | `vars`/secret | não |
| `CONTACT_FROM` | `vars`/secret | não (deve ser remetente verificado na Brevo) |

Ausentes ⇒ `/api/contact` responde 503 `server_misconfigured` e `/api/health` reporta
`degraded` (o contato é a única capacidade de servidor do site).

## 6. Trade-offs

- **Síncrono** (espera o provider): simples e dá feedback real ao visitante; em pico de
  spam o rate limit protege antes. Fila (Queues) fica como evolução se o volume crescer.
- **Um provider:** `worker/email/brevo.ts` isola a chamada; trocar de provider é
  substituir o adapter, não o handler.
- **Sem anti-bot robusto** (Turnstile): honeypot + rate limit + WAF. Turnstile é o próximo
  passo se houver spam real; exige chave de site (pública) e verificação no Worker.

## 7. Critérios de aceite

- [ ] `POST /api/contact` válido ⇒ 202 e dois e-mails (admin + confirmação) via Brevo.
- [ ] Payload inválido ⇒ 400 sem detalhar campos.
- [ ] `GET /api/contact` ⇒ 405 com `Allow`.
- [ ] Honeypot preenchido ⇒ 202 e o provider **não** é chamado.
- [ ] Corpo > 16 KB ⇒ 413; `text/plain` ⇒ 415.
- [ ] 6º envio em 10 min do mesmo IP ⇒ 429 com `Retry-After`.
- [ ] Sem `BREVO_API_KEY` ⇒ 503 `server_misconfigured`.
- [ ] Provider 500/timeout ⇒ 502 `email_delivery_failed`, sem vazar corpo do provider.
- [ ] Nenhuma resposta/log contém nome, e-mail ou mensagem do visitante.
- [ ] `src/` sem qualquer referência a Supabase.
