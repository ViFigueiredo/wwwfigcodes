# FigCodes Website - Developer Guide

## 📌 Visão Geral
Este é o site institucional da FigCodes, desenvolvido como uma Single Page Application (SPA) moderna e performática. O projeto inclui a apresentação da empresa, serviços, depoimentos e páginas dedicadas a produtos como o WhatsUpLeads.

## 🛠️ Tech Stack
- **Framework Core**: React (v18+) com TypeScript
- **Build Tool**: Vite
- **Estilização**: Tailwind CSS + Shadcn UI (Radix UI)
- **Roteamento**: React Router DOM (v6)
- **Gerenciamento de Estado/Data**: React Query (@tanstack/react-query)
- **Backend**: nenhum — apenas Worker na borda (Cloudflare) + Brevo para e-mail
- **Deploy/Borda**: Cloudflare Workers + Static Assets (Wrangler v4) — API em `/api/*`
- **Icons**: Lucide React
- **UI Components**: Sonner (Toasts), Radix UI Primitives

## 📂 Estrutura do Projeto
- `src/`
  - `components/`: Componentes reutilizáveis e seções da Home.
    - `ui/`: Componentes base do Shadcn UI (não editar diretamente se possível).
  - `pages/`: Páginas completas (WhatsUpLeads, Terms, Privacy, NotFound).
  - `hooks/`: Custom hooks (use-mobile, use-toast).
  - `lib/`: Utilitários (utils.ts).
  - `integrations/api.ts`: cliente tipado da API de borda (`/api/*`).
  - `worker/`: Worker Cloudflare (router, handlers, env, http, email).
  - `test/worker/`: contratos da API rodando em `workerd`.
  - `test/config/`: asserções de deploy (wrangler, `_headers`, segredos).
  - `App.tsx`: Definição de rotas e layout principal.
  - `main.tsx`: Ponto de entrada da aplicação.

## 🚀 Comandos Principais
- `pnpm dev`: Inicia servidor de desenvolvimento (Vite).
- `pnpm build`: Gera build de produção.
- `pnpm lint`: Executa verificação de código (ESLint).
- `pnpm preview`: Visualiza o build de produção localmente.
- `pnpm dev:worker`: Roda o Worker + `dist/` na borda local (`:8787`).
- `pnpm test`: Testes (workerd) — obrigatório antes de commit.
- `pnpm typecheck`: TypeScript da SPA + Worker.
- `pnpm types`: Regenera `worker-configuration.d.ts`.
- `pnpm deploy` / `pnpm deploy:staging`: Publica no Cloudflare.

## 📏 Padrões e Regras (AI Rules)
- **Fluxo de trabalho**: Este projeto commita **direto na `main`**. Não criar branches de feature nem git worktrees; commitar, rodar `pnpm test`/`pnpm typecheck` e dar `push` em `main` (é o que dispara o deploy na Cloudflare).
- **Rotas**: Devem ser mantidas em `src/App.tsx`.
- **Estilos**: Priorizar Tailwind CSS.
- **Componentes**: Utilizar componentes do diretório `src/components/ui` (Shadcn) sempre que possível.
- **Ícones**: Utilizar `lucide-react`.
- **Novas Páginas**: Criar em `src/pages/` e adicionar rota em `App.tsx`.
- **Segredos**: Nunca no bundle. Use `wrangler secret put` + `.dev.vars` local (`BREVO_API_KEY`).
- **Sem backend próprio**: não reintroduza banco/auth/sessão sem um SDD em `docs/specs/`.
- **API nova**: criar handler em `worker/handlers/`, registrar em `worker/router.ts`, cobrir com teste em `test/worker/`.
- **E-mail**: provedor isolado em `worker/email/`; trocar de provedor não deve tocar no handler.
- **Assets com hash**: cache imutável via `public/_headers`; não alterar sem revisar o SDD.
- **Deploy/roteamento**: qualquer mudança em `wrangler.jsonc` exige `pnpm types` e `pnpm test`.

## 🔗 Rotas Atuais
- `/`: Home (Landing Page)
- `/whatsupleads`: Página do produto WhatsUpLeads
- `/termos-de-uso`: Termos de Uso
- `/politica-de-privacidade`: Política de Privacidade
