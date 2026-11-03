# Figcodes Website

Site institucional da Figcodes: SPA em React + Vite publicada na **Cloudflare**
(Worker + Static Assets), com envio do formulário de contato feito na borda.

## Stack principal

- React 18 + TypeScript
- Vite 6
- Tailwind CSS + shadcn/ui (Radix UI)
- React Router DOM
- Cloudflare Workers + Static Assets (Wrangler v4) — API em `/api/*`
- Brevo (API transacional) para e-mail do formulário de contato

Não há backend próprio além da borda: sem banco, sem autenticação, sem sessão.

## Estrutura do projeto

```txt
src/
	components/       # seções e componentes compartilhados
	pages/            # páginas roteadas
	integrations/     # cliente tipado da API de borda (/api/*)
worker/
	index.ts          # entrypoint do Worker
	router.ts         # tabela de rotas
	env.ts            # validação de configuração (Zod)
	handlers/         # health, contact
	email/brevo.ts    # adapter de e-mail (troca de provedor = trocar este arquivo)
test/
	worker/           # contratos da API rodando em workerd
	config/           # asserções de deploy (wrangler, _headers, segredos)
docs/specs/         # SDD das features
```

O `dist/` é servido pela borda; `worker/index.ts` atende `/api/*` na mesma origem.

## Pré-requisitos

- Node.js 18+
- pnpm 10+

## Instalação

```bash
pnpm install
```

## Variáveis de ambiente

**O front-end não usa nenhuma variável.** Não existe chave pública, banco ou backend
a configurar no build — nada é embutido no bundle.

A única configuração vive no Worker (runtime):

| Variável | Como configurar | Sensível |
|---|---|---|
| `BREVO_API_KEY` | `wrangler secret put BREVO_API_KEY` | **sim** |
| `CONTACT_TO` | `vars` (destinatário das notificações) | não |
| `CONTACT_FROM` | `vars` (remetente verificado na Brevo) | não |
| `TURNSTILE_SITE_KEY` | `vars` — só para **ativar** a verificação anti-bot | não |
| `TURNSTILE_SECRET_KEY` | `wrangler secret put` — par do sitekey | **sim** |

Para desenvolvimento local, copie `.dev.vars.example` para `.dev.vars`.

## Scripts

- `pnpm dev` — SPA em desenvolvimento (Vite + HMR)
- `pnpm build` — build de produção (`dist/`)
- `pnpm preview` — pré-visualiza o build local
- `pnpm dev:worker` — sobe o Worker + assets em `http://localhost:8787`
- `pnpm test` — testes no runtime real (workerd) + asserções de deploy
- `pnpm typecheck` — TypeScript da SPA e do Worker
- `pnpm types` — regenera `worker-configuration.d.ts`
- `pnpm lint` — ESLint
- `pnpm deploy` / `pnpm deploy:staging` — publica no Cloudflare

## API

| Rota | Método | Descrição |
|---|---|---|
| `/api/health` | GET | liveness (`200 ok` / `503 degraded`). Com `?deep=1`, valida a credencial na Brevo e devolve `checks.email` |
| `/api/config` | GET | configuração pública (sitekey do Turnstile) |
| `/api/contact` | POST | envia o formulário de contato (validação, honeypot, rate limit, Turnstile) |

Contratos completos: `docs/specs/contact-endpoint.md`.

## Rotas do site

- `/` — home
- `/whatsupleads` — página do produto WhatsUpLeads
- `/figchat` — página do FigChat
- `/portal-s4a` — página do Portal S4A
- `/termos-de-uso` — Termos de Uso
- `/politica-de-privacidade` — Política de Privacidade

## Documentação técnica

- `docs/specs/cloudflare-workers.md` — deploy em Cloudflare (Workers + Static Assets)
- `docs/specs/contact-endpoint.md` — contrato e segurança do formulário de contato
- `docs/SYSTEM_DESIGN.md` — visão de arquitetura
- `docs/SCALING.md` — estratégia de escalabilidade
- `docs/TRADEOFFS.md` — decisões técnicas e trade-offs

## Deploy (Cloudflare Workers + Wrangler)

Um único Worker (`wwwfigcodes`) serve `dist/` e expõe `/api/*`. Roteamento SPA via
`assets.not_found_handling = "single-page-application"`.

### 1. Pré-requisitos

```bash
pnpm install
pnpm exec wrangler login   # ou defina CLOUDFLARE_API_TOKEN no CI
```

### 2. Segredos do Worker

```bash
pnpm exec wrangler secret put BREVO_API_KEY
```

Anti-bot: **ativo (modo invisible)** com o widget Turnstile `figcodes-website` (domínios
`www.figcodes.tech` e `figcodes.tech`). `TURNSTILE_SITE_KEY` é var no
`wrangler.jsonc`; `TURNSTILE_SECRET_KEY` é secret do Worker. Para desativar,
remova o secret — o Worker deixa de exigir token e o widget não bloqueia nada.

`CONTACT_TO` e `CONTACT_FROM` são `vars` no `wrangler.jsonc` (não são segredos).

### 3. Publicar

```bash
pnpm deploy            # produção
pnpm deploy:staging    # --env staging
```

Workers Builds (Git integration) roda `pnpm run build` + `npx wrangler deploy` a
cada push em `main`. Configure essas duas variáveis em **Settings > Build** apenas
se voltar a existir configuração pública de front-end — hoje não há nenhuma.

### 4. Pós-deploy

1. Custom Domain `www.figcodes.tech` no Worker; apex `figcodes.tech` redireciona 301 para `www` (Single Redirect na zona).
2. Rate limiting no dashboard em `/api/contact` como segunda camada (o Worker já limita 5/10 min por IP).
3. Monitore `observability` (5xx e p95). Já existe uma Notification Policy
   `workers_observability_real_time_issue` com destino de e-mail; para um limiar
   exato de 5xx, crie a regra em **Workers → wwwfigcodes → Observability → Alerts**.
4. Readiness real: `curl -s 'https://www.figcodes.tech/api/health?deep=1'` → `checks.email: "ok"`.
5. Rollback: `pnpm exec wrangler rollback`.
