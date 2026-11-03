# SDD — Deploy em Cloudflare Workers (Static Assets) via Wrangler

- **Status:** Aprovado para implementação
- **Feature:** `feat/cloudflare-workers`
- **Autor:** Software Architect
- **Data:** 2026-11-03

---

## 1. Contexto e problema

O front-end é uma SPA React/Vite compilada para `dist/` (arquivos estáticos + `index.html`).
Hoje o deploy é descrito de forma genérica (“Vercel/Netlify/outro host estático”) e não há
configuração de borda: nenhum header de segurança, nenhum controle de cache, nenhuma API
de borda.

Dois problemas concretos motivam esta entrega:

1. **Roteamento:** as rotas são client-side (`BrowserRouter`). Em qualquer host estático sem
   fallback SPA, acessar `/whatsupleads` diretamente (link compartilhado, refresh, SEO crawler)
   retorna 404.
2. **Vazamento de endpoint interno (segurança):** `VITE_WEBHOOK_CLIENTES` é uma variável
   `VITE_*`, portanto **é embutida no bundle JavaScript** e legível por qualquer visitante.
   O endpoint de clientes (dados com PII: `cpfCnpj`, `email`, `phone`) é chamado direto do
   navegador em `UserRegistrationForm` e `UserEditForm`.

## 2. Objetivo

Publicar a aplicação em Cloudflare via Wrangler com:

- SPA roteada corretamente em produção (fallback `index.html`).
- Headers de segurança e política de cache por tipo de asset.
- API de borda mínima (`/api/*`) que **elimina o endpoint interno do bundle**.
- Ambiente reproduzível (`wrangler dev`), tipado (`wrangler types`) e testado (vitest
  no runtime real `workerd`).

### Não objetivos

- SSR / meta-framework. A aplicação permanece CSR.
- Substituir Supabase Edge Functions (continuam sendo o backend de domínio).
- CI/CD completo com segredos de produção (entregue como workflow opcional documentado).

## 3. Decisão arquitetural

### 3.1 Workers Static Assets em vez de Pages + Worker separado

| Critério | Pages (+ Functions) | Workers + Static Assets (**escolhido**) |
|---|---|---|
| Serving de assets | Sim | Sim (mesmo custo: assets são gratuitos) |
| Roteamento SPA | `_redirects` | `assets.not_found_handling` (nativo, sem rewrite) |
| API na mesma origem | Pages Functions (adapters) | `main` + `assets.run_worker_first` |
| Recursos de borda (Durable Objects, Cron, Queues, version metadata) | Limitado | Completo |
| Status do produto | Legado (guia oficial de migração Pages→Workers) | Caminho recomendado |
| Rollback / observabilidade | Básico | `observability`, `CF_VERSION_METADATA` |

**Decisão:** um único Worker `wwwfigcodes` com `assets.directory = ./dist` e
`main = ./worker/index.ts`. Isso entrega o comportamento de Pages (CDN de estáticos) e o de
Workers (API na mesma origem, sem CORS cross-origin) em um único artefato versionado.

**Compatibilidade com Pages preservada:** `dist/` e o arquivo `_headers` são exatamente os
mesmos que um projeto Pages consumiria. Se for necessário voltar para Pages, basta
`pages_build_output_dir` + `_redirects` (ver §11).

### 3.2 Diagrama de fluxo (request)

```mermaid
flowchart TD
  A[Visitante] --> B{Cloudflare Edge}
  B -->|GET /assets/*.js| C[Static Asset hashed<br/>cache immutable 1 ano]
  B -->|GET /whatsupleads<br/>Sec-Fetch-Mode: navigate| D[not_found_handling<br/>single-page-application]
  D --> E[index.html<br/>must-revalidate]
  B -->|GET /api/*| F[Worker: worker/index.ts]
  F --> G{Rota + método}
  G -->|/api/health| H[200 JSON status]
  G -->|/api/clientes| I{AuthN}
  I -->|sem token| J[401 unauthorized]
  I -->|token inválido| J
  I -->|token Supabase OK| K{AuthZ: role admin}
  K -->|não admin| L[403 forbidden]
  K -->|admin| M{Cache 60s?}
  M -->|hit| N[200 JSON clients]
  M -->|miss| O[fetch upstream<br/>timeout 8s]
  O --> P[Zod: valida + minimiza PII]
  P --> N
  O -->|timeout| Q[504 upstream_timeout]
  O -->|erro| R[502 upstream_error]
```

## 4. Estrutura de arquivos

```txt
wrangler.jsonc                 # config do Worker (assets, vars, envs)
worker/
  index.ts                     # entrypoint: fetch handler
  router.ts                    # tabela de rotas (sem dependências)
  http.ts                      # json(), problem(), security headers, requestId
  env.ts                       # validação de env com Zod (fail-fast)
  auth.ts                      # verificação de JWT Supabase + role
  rate-limit.ts                # token bucket por isolate (defesa em profundidade)
  handlers/
    health.ts
    clientes.ts                # proxy upstream + cache + validação
    not-found.ts
  schemas.ts                   # contratos Zod compartilhados
worker-configuration.d.ts      # gerado por `wrangler types` (versionado)
tsconfig.worker.json           # tsconfig isolado (lib ES2023, sem DOM)
vitest.config.ts               # @cloudflare/vitest-pool-workers
test/worker/*.test.ts          # testes executando em workerd
public/_headers                # headers estáticos (copiado p/ dist)
src/integrations/api.ts        # client fetch tipado p/ /api/*
```

## 5. Contratos de API

Base: mesma origem do site. Todas as respostas são `application/json; charset=utf-8`.

### Convenções de erro

```json
{ "error": { "code": "unauthorized", "message": "Autenticação necessária.", "requestId": "01J..." } }
```

- `message` é **estável e genérica** — nunca ecoa corpo do upstream, token, URL ou stack.
- `requestId` correlaciona com o log estruturado (`console.log` JSON) sem dados pessoais.

| Situação | Status | `code` |
|---|---|---|
| Rota de API inexistente | 404 | `not_found` |
| Método não permitido | 405 | `method_not_allowed` (+ header `Allow`) |
| Sem/inválido `Authorization` (Supabase respondeu 401/403) | 401 | `unauthorized` |
| Supabase indisponível/removido ao validar token (410, 5xx, timeout) | 503 | `identity_unavailable` |
| Autenticado sem `role = admin` | 403 | `forbidden` |
| Excesso de requisições | 429 | `rate_limited` (+ `Retry-After`) |
| Env de runtime ausente/inválido | 503 | `server_misconfigured` |
| Upstream timeout | 504 | `upstream_timeout` |
| Upstream 4xx/5xx | 502 | `upstream_error` |

### 5.1 `GET /api/health`

Sem autenticação. `Cache-Control: no-store`.

```json
{ "status": "ok", "environment": "production", "version": "3f9c1a2", "timestamp": "2026-11-03T18:00:00.000Z" }
```

**Liveness não depende de configuração opcional.** A rota é resolvida antes da
validação de env e nunca retorna 500: sem `SUPABASE_URL`/`SUPABASE_ANON_KEY`
responde **503** com `status: "degraded"`. Ausência de `CLIENTES_WEBHOOK_URL`
não afeta o health — é dependência exclusiva de `/api/clientes`. Rotas
inexistentes respondem 404 mesmo com env incompleto.

`version` vem do binding `CF_VERSION_METADATA` (id da versão deployada); em `wrangler dev`
cai para `"dev"`. Não expõe commit hash, hostname ou qualquer config interna.

### 5.2 `GET /api/clientes`

Requer `Authorization: Bearer <supabase-access-token>` e `role = admin` no perfil.

Resposta (PII **minimizada** — apenas os campos usados pela UI):

```json
{
  "clients": [
    { "id": "cus_123", "name": "ACME", "email": "a@acme.com", "phone": "+55...", "cpfCnpj": "..." }
  ],
  "count": 1,
  "cached": false
}
```

Regras:

- Campos fora da allowlist (`id`, `name`, `email`, `phone`, `cpfCnpj`) são **descartados**.
- Máximo de 500 itens por resposta (proteção de memória/CPU do isolate).
- `Cache-Control: private, no-store` — nunca cacheável por CDN, porque contém PII.
- Cache interno: `caches.default`, chave por origem, TTL 60s, **apenas** após autorização.
- Coalescência de requisições concorrentes por isolate (`Map<chave, Promise>`), evitando
  *thundering herd* no upstream quando vários admins abrem a tela ao mesmo tempo.
- Timeout do upstream: 8s (`AbortSignal.timeout`), sempre convertido em 504 sanitizado.
- `CLIENTES_WEBHOOK_URL` é validada **na rota**, não no boot: sem ela a resposta é
  503 `server_misconfigured` antes de qualquer ida ao Supabase (falha barata).

## 6. Segurança (OWASP Top 10 / ASVS)

| Risco | Controle implementado |
|---|---|
| **A01 Broken Access Control** | `/api/clientes` exige JWT Supabase válido **e** `role = admin` verificado via `profiles` sob RLS (o token do usuário é a autoridade). |
| **A02 Cryptographic Failures** | Nenhum segredo no bundle. `CLIENTES_WEBHOOK_URL` é secret do Wrangler; token Supabase só transita em memória. |
| **A03 Injection** | Entrada validada por Zod; `id` do usuário é `encodeURIComponent` ao montar a query PostgREST; nenhum SQL/HTML concatenado. |
| **A05 Security Misconfiguration** | `_headers` com CSP, HSTS, `nosniff`, `frame-ancestors 'none'`, `Referrer-Policy`, `Permissions-Policy`. Env validado no boot (fail-fast). |
| **A06 Vulnerable Components** | Sem dependências de runtime no Worker (só `zod`, já presente no projeto). |
| **A08 Data Integrity** | Resposta do upstream validada por schema antes de sair; tipos desconhecidos rejeitados. |
| **A09 Logging Failures** | Log JSON com `requestId`, `route`, `status`, `durationMs`, `cfRay`. Nunca loga token, `cpfCnpj`, `email` ou URL do upstream. |
| **A10 SSRF** | O Worker só busca a URL vinda de secret (não do usuário). Nenhum parâmetro de request influencia o destino. |
| Enumeração / força bruta | Rate limit por IP (`CF-Connecting-IP`) 30 req/min; recomendação de regra WAF no dashboard (§10). |
| Vazamento por erro | Handler global converte exceção em 500 genérico + log interno. |

**CSP aplicada** (via `_headers`, não pelo Worker — ver nota abaixo):

```txt
default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://*.supabase.co wss://*.supabase.co;
frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests
```

> **Nota técnica:** headers de `_headers` **não** se aplicam a respostas geradas pelo Worker.
> Por isso `worker/http.ts` aplica os headers relevantes (`no-store`, `nosniff`,
> `X-Content-Type-Options`, `Referrer-Policy`) manualmente em toda resposta de `/api/*`.

## 7. Gestão de configuração e segredos

| Variável | Onde vive | Sensível | Uso |
|---|---|---|---|
| `VITE_SUPABASE_URL` | build (Vite/Cloudflare Build env) | Não | cliente Supabase no browser |
| `VITE_SUPABASE_ANON_KEY` | build | Não (chave pública por design, protegida por RLS) | cliente Supabase no browser |
| `SUPABASE_URL` | `vars` do `wrangler.jsonc` | Não | Worker: validação de token |
| `SUPABASE_ANON_KEY` | `vars` do `wrangler.jsonc` | Não | Worker: `apikey` nas chamadas de auth |
| `CLIENTES_WEBHOOK_URL` | **`wrangler secret put`** | **Sim** | Worker: proxy upstream (opcional no boot) |
| `ALLOWED_ORIGINS` | `vars` | Não | allowlist de CORS |
| `ENVIRONMENT` | `vars` por env | Não | observabilidade |

> **Fronteira crítica build × runtime.** `VITE_*` é substituído pelo Vite durante o
> `vite build`; variáveis de runtime do Worker (`vars`/`secrets`) **não** entram no bundle.
> O `vite.config.ts` **aborta o build** (exit 1, mensagem acionável) quando as
> `VITE_*` obrigatórias não estão presentes; `ALLOW_MISSING_PUBLIC_ENV=1` é o
> escape hatch explícito. A mensagem aponta `Settings > Build > Variables and Secrets`.
> Por isso o build precisa das duas `VITE_*` no *build environment* (Cloudflare Build
> Variables ou CI). Quando faltam, `src/integrations/supabase/client.ts` não lança no
> import: expõe `supabaseConfigured`/`missingSupabaseEnv` e `src/main.tsx` renderiza
> `MissingConfigScreen` (falha visível, em vez de tela branca).

Regras:

- `.dev.vars` (local) é gitignored; `.dev.vars.example` é versionado com placeholders.
- `wrangler.jsonc` nunca contém segredo. `CLIENTES_WEBHOOK_URL` **nunca** aparece em log.
- `VITE_WEBHOOK_CLIENTES` é **removida** do front-end e do `.env.example`.

## 8. Performance

- Assets hasheados (`/assets/*`) com `Cache-Control: public, max-age=31536000, immutable`.
- `index.html` com `must-revalidate` (ETag já enviado pela borda) → deploy sem cache preso.
- `assets_navigation_prefers_asset_serving` (implícito por `compatibility_date >= 2025-04-01`):
  navegação não invoca o Worker → menos invocações faturáveis.
- `run_worker_first: ["/api/*"]` garante que só a API paga invocação.
- Sem `await` desnecessário: log via `ctx.waitUntil`, preservando latência do request.
- Resposta de `/api/clientes` capada em 500 itens + cache de 60s reduz fan-out ao upstream.

## 9. Concorrência

| Cenário | Proteção |
|---|---|
| N requests simultâneos ao mesmo upstream | coalescência por `Map<chave, Promise>` no isolate |
| Rate limit sob múltiplos isolates | limiter local (defesa em profundidade) + regra WAF (autoridade real) |
| Abort/timeout do cliente | `request.signal` propagado ao `fetch` upstream via `AbortSignal.any` |
| Falha do upstream | não envenena cache; erro não é cacheado |

## 9.1 Configuração efetiva do Workers Builds

Valores em produção hoje (Workers Builds conectado a `ViFigueiredo/wwwfigcodes`, branch `main`,
`auto_build_enabled: true`, `path_includes: ["*"]`):

| Campo | Valor |
|---|---|
| Build command | `pnpm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |

**Escopo de build** (`production_settings.environment_variables`) — só as públicas:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

**Escopo de runtime** (`wrangler secret put`) — o Worker em execução:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `CLIENTES_WEBHOOK_URL`

Confundir os dois escopos é o erro mais provável nesta arquitetura: variáveis no escopo de
build **não** chegam ao Worker em execução e variáveis de runtime **não** entram no bundle.
O sintoma típico do primeiro caso é a tela "Configuração ausente no build"; do segundo,
`/api/health` respondendo **503** com `status: "degraded"`.

## 10. Plano de rollout

1. `pnpm install` → `pnpm wrangler types` (gera `worker-configuration.d.ts`).
2. `pnpm test` (workerd) e `pnpm typecheck`.
3. `pnpm build && pnpm dev:worker` — validar localmente: `/`, `/whatsupleads` (deep link),
   `/api/health`, `/api/clientes` sem token (401).
4. `wrangler secret put CLIENTES_WEBHOOK_URL` (por ambiente).
5. `pnpm deploy:staging` → smoke test → `pnpm deploy`.
6. Domínio: `wrangler` + Custom Domain `figcodes.tech` / `www.figcodes.tech`.
7. Dashboard: ativar *Rate limiting rule* em `/api/*` (30 req/min por IP) e *Bot Fight Mode*.
8. Monitorar `observability` (erros 5xx, p95) por 24h.

Rollback: `wrangler rollback` (ou `deployments` + versão anterior) — assets e Worker são
versionados juntos.

## 11. Compatibilidade com Cloudflare Pages (fallback)

Se for necessário publicar em Pages:

1. `wrangler.jsonc`: substituir `assets` por `pages_build_output_dir: "./dist"`.
2. Criar `public/_redirects` com `/api/* /404 404` e `/* /index.html 200`.
3. Funções de API em `functions/api/[[path]].ts` reaproveitando `worker/handlers`.

Não faz parte desta entrega (duplicaria a superfície de deploy).

## 12. Critérios de aceite

- [ ] `pnpm build` gera `dist/` com `_headers` copiado.
- [ ] Deep link (`/whatsupleads`) resolve para o app (200 + HTML), não 404.
- [ ] `/api/health` responde 200 sem autenticação.
- [ ] `/api/clientes` sem token → 401; token inválido → 401; não-admin → 403.
- [ ] `/api/clientes` como admin → lista sanitizada (5 campos), `no-store`.
- [ ] Upstream timeout → 504 sanitizado; erro → 502 sanitizado.
- [ ] Nenhuma resposta de erro contém token, URL de upstream ou stack.
- [ ] `dist/assets/**` servido com cache imutável; `index.html` com `must-revalidate`.
- [ ] `pnpm lint`, `pnpm typecheck` e `pnpm test` verdes.
- [ ] `VITE_WEBHOOK_CLIENTES` não existe mais no bundle (`grep` no `dist/assets/*.js`).
