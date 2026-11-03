# SYSTEM DESIGN

## Objetivo do sistema

Site institucional com páginas públicas e um formulário de contato. Toda a lógica de
servidor vive na borda da Cloudflare; **não há banco de dados, autenticação nem sessão**.

## Visão de alto nível

- **Front-end SPA** em React/Vite, renderizado no cliente.
- **Roteamento** com React Router (`src/App.tsx`).
- **Borda (Cloudflare Worker)** serve os assets e expõe `/api/*`.
- **E-mail transacional** via Brevo, chamado pelo Worker (chave nunca vai ao browser).

## Diagrama de arquitetura

```mermaid
flowchart LR
  U[Visitante] --> CF[Cloudflare Edge]
  CF -->|assets estaticos| SPA[SPA React/Vite]
  CF -->|POST /api/contact| W[Worker wwwfigcodes]
  W -->|validation + honeypot + rate limit| W
  W -->|API transacional| BR[Brevo]
  BR --> ADM[contato@figcodes.tech]
  BR --> CLI[Visitante - confirmacao]
  W -->|GET /api/health| H[liveness/readiness]
```

## Componentes

### 1) Front-end

- Entrada: `src/main.tsx` e `src/App.tsx`.
- Seções da home desacopladas por componente (`HeroSection`, `ServicesSection`, ...).
- Cliente da API de borda em `src/integrations/api.ts` (único consumidor: `ContactForm`).

### 2) Worker (borda)

```txt
worker/
  index.ts        # roteia /api/*, aplica CORS/headers, loga sem PII
  router.ts       # tabela de rotas (método + handler)
  env.ts          # validação Zod; config de e-mail é opcional no boot
  handlers/
    health.ts     # 200 ok / 503 degraded
    contact.ts    # validação, honeypot, rate limit 5/10min/IP
  email/brevo.ts  # adapter do provedor (troca isolada)
  http.ts         # envelope de erro, CORS, security headers
  rate-limit.ts   # janela deslizante por isolate
```

### 3) E-mail

`POST /api/contact` envia duas mensagens: notificação ao time (obrigatória) e
confirmação ao visitante (best-effort). Falha do provedor vira `502` sanitizado.

## Fluxos principais

### Navegação pública

1. A borda serve os assets; navegação sem match cai em `index.html` (fallback SPA).
2. O Worker só é invocado em `/api/*` (`assets.run_worker_first`).

### Contato

1. Visitante envia o formulário (`src/integrations/api.ts`).
2. Worker valida (`Zod`), checa honeypot e rate limit por IP.
3. Worker chama a Brevo com o segredo `BREVO_API_KEY`.
4. Time recebe a mensagem; visitante recebe confirmação.

## Segurança e limites

- Nenhum segredo no bundle: o front-end não tem variáveis de ambiente.
- Destinatários fixos por configuração (sem relay aberto).
- Validação de schema, limite de corpo (16 KB), honeypot e rate limit.
- Erros normalizados com `requestId`; logs sem PII.
- CSP, HSTS, `nosniff` e `frame-ancestors 'none'` via `public/_headers`.

## Observabilidade

- `observability` habilitado no Worker; log JSON por request (`requestId`, rota,
  status, duração, `cfRay`) sem dados pessoais.
- `/api/health` distingue liveness (Worker responde) de readiness (e-mail configurado).
- **Alerta ativo:** Notification Policy `workers_observability_real_time_issue`
  (e-mail) — dispara quando a Workers Observability detecta issue no Worker,
  o que cobre picos de 5xx. Teste de entrega validado via API.
- Para limiar explícito (ex.: erro > 5% em 5 min por rota), criar a regra em
  Workers → Observability → Alerts; a API de *automations* existe, mas o schema
  não é documentado publicamente e não foi usado aqui.

## Histórico

Até 2026-11 o projeto usava Supabase (Auth + Postgres + Edge Functions) para um
backoffice de usuários/clientes que nunca foi roteado no front-end. O projeto
Supabase foi removido (`410 Project removed`) e a arquitetura passou a ser
exclusivamente de borda, mantendo apenas o formulário de contato.
