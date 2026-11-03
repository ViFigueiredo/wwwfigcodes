# Figcodes Website

Aplicação web institucional da Figcodes, construída com React + Vite + TypeScript, com UI baseada em Tailwind/shadcn e integrações com Supabase (cliente e Edge Functions).

## Stack principal

- React 18 + TypeScript
- Vite 6
- Tailwind CSS + shadcn/ui (Radix UI)
- React Router DOM
- Supabase JS (`@supabase/supabase-js`)
- Supabase Edge Functions (Deno)

## Estrutura do projeto

```txt
src/
	components/           # seções e componentes compartilhados
	pages/                # páginas roteadas
	integrations/         # cliente Supabase e cliente da API de borda (/api/*)
worker/                 # Worker Cloudflare: API de borda em /api/*
test/                   # testes (workerd + asserções de deploy)
supabase/functions/     # funções serverless (create-user, get-users, etc.)
docs/specs/             # SDD das features
```

O site é publicado como **Cloudflare Worker com Static Assets**: o `dist/` é servido
pela borda (comportamento equivalente ao Pages) e `worker/index.ts` atende `/api/*`
na mesma origem.

## Pré-requisitos

- Node.js 18+
- pnpm 10+
- Projeto Supabase configurado

## Instalação

```bash
pnpm install
```

> 🛑 **O build aborta** se `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` não existirem
> no ambiente de build (guard em `vite.config.ts`), com a mensagem apontando onde
> configurar. Isso evita publicar um bundle que mostra "Configuração ausente no build".
> Escape hatch consciente: `ALLOW_MISSING_PUBLIC_ENV=1`.

> ⚠️ **`VITE_*` é resolvido em BUILD TIME.** Variáveis de *runtime* do Worker
> (vars/secrets no painel Cloudflare) **não** entram no bundle. Se o build rodar sem
> elas, a aplicação mostra a tela "Configuração ausente no build" — não é bug de deploy.

## Variáveis de ambiente

Build (públicas por design, entram no bundle do navegador) — em `.env`:

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

### Onde configurar as variáveis de build na Cloudflare

- **Workers Builds / Pages**: Settings → *Build* → **Variables and Secrets** →
  `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` → salvar **e refazer o build**.
- **GitHub Actions**: repository *Variables* `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`
  (o workflow `.github/workflows/deploy.yml` já as injeta no passo de build).
- **Deploy manual (`pnpm deploy`)**: precisam existir no `.env` local no momento do `pnpm build`.

Runtime do Worker (nunca no bundle) — em `.dev.vars` local e via `wrangler secret put`
em produção:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `CLIENTES_WEBHOOK_URL` (**segredo**: endpoint interno de clientes)

Para Edge Functions, configure também no ambiente do Supabase:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USERNAME`
- `SMTP_PASSWORD`

## Scripts

- `pnpm dev` — SPA em desenvolvimento (Vite + HMR)
- `pnpm build` — build de produção (`dist/`)
- `pnpm build:dev` — build em modo development
- `pnpm preview` — pré-visualiza build local
- `pnpm dev:worker` — sobe o Worker + assets em `http://localhost:8787`
- `pnpm test` — testes no runtime real (workerd) + asserções de deploy
- `pnpm typecheck` — TypeScript da SPA e do Worker
- `pnpm types` — regenera `worker-configuration.d.ts`
- `pnpm lint` — executa ESLint
- `pnpm deploy` / `pnpm deploy:staging` — publica no Cloudflare

## Rotas principais

- `/` — home
- `/whatsupleads` — página de produto/serviço
- `/termos-de-uso` — termos de uso
- `/politica-de-privacidade` — política de privacidade

## Documentação técnica

- `docs/specs/cloudflare-workers.md` — SDD do deploy em Cloudflare (contratos, segurança, rollout)
- `docs/SYSTEM_DESIGN.md` — visão de arquitetura e componentes
- `docs/SCALING.md` — estratégia de escalabilidade
- `docs/TRADEOFFS.md` — decisões técnicas e trade-offs

## Deploy (Cloudflare Workers + Wrangler)

Arquitetura: um único Worker (`wwwfigcodes`) serve `dist/` via Static Assets e expõe
`/api/*`. Roteamento SPA é feito por `assets.not_found_handling = "single-page-application"`.
Detalhes em `docs/specs/cloudflare-workers.md`.

### 1. Pré-requisitos

```bash
pnpm install
pnpm exec wrangler login   # ou defina CLOUDFLARE_API_TOKEN no CI
```

### 2. Segredos do Worker (por ambiente)

```bash
pnpm exec wrangler secret put SUPABASE_URL
pnpm exec wrangler secret put SUPABASE_ANON_KEY
pnpm exec wrangler secret put CLIENTES_WEBHOOK_URL   # segredo: endpoint interno
```

### 3. Publicar

```bash
pnpm deploy            # produção  -> https://figcodes.tech
pnpm deploy:staging    # staging    -> --env staging
```

### 4. Pós-deploy

1. Configure o Custom Domain (`figcodes.tech` / `www.figcodes.tech`) no painel do Worker.
2. Ative Rate limiting (30 req/min por IP) em `/api/*` e Bot Fight Mode.
3. Monitore `observability` (5xx e p95) por 24h.
4. Rollback: `pnpm exec wrangler rollback`.

### Funções Supabase

Continuam sendo o backend de domínio; faça o deploy separado:

```bash
pnpm exec supabase functions deploy
```

---

Se quiser, posso na sequência adicionar um diagrama de arquitetura (C4 simplificado) em Mermaid dentro de `docs/SYSTEM_DESIGN.md`.
