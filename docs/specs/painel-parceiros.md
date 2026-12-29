# SDD — Programa de indicação e painel de parceiros

- **Status:** Aprovado pelo dono (conversa de 2026-12-29)
- **Contexto:** clientes indicam novos clientes e ganham desconto no próprio plano. O site
  passa a guardar indicações e a mostrar ao cliente quantos indicados tem e quanto economiza.
- **Exceção ao "sem backend próprio"** de `AGENTS.md`: usa **Cloudflare D1** (SQLite gerenciado),
  acessado só pelo Worker.

## 1. Fluxo

1. Admin cria o cliente (parceiro) em `/admin/indicacoes`; o sistema gera o **código**
   (`dna-k7q3`) e um **token** de acesso, mostrado **uma única vez** como link do painel
   (`/parceiro#t=<token>`).
2. O cliente divulga `https://www.figcodes.tech/?ref=<código>`. O front guarda o código por
   30 dias (`src/lib/referral.ts`) e o anexa às mensagens de WhatsApp e ao formulário.
3. Formulário com `referral` válido ⇒ após enviar o e-mail, o Worker cria uma indicação
   `contato` (origem `site`). Falha no banco nunca falha o contato.
4. Admin acompanha: `contato → fechou → pagou` (ou `descartado`) e informa o valor mensal.
5. O cliente vê em `/parceiro`: link, indicados pagando, % de desconto e economia mensal.

## 2. Desconto

`desconto = plano × min(indicados_pagando × pct, teto)%`, em centavos inteiros. Só conta
`status = pagou`. `pct` (padrão 10) e `teto` (padrão 50) ficam na tabela `settings`.
O desconto é **aplicado à mão** na cobrança (Muse/planilha); o painel só calcula e mostra.

## 3. Segurança

| Ameaça | Controle |
|---|---|
| Cliente forjar link/código | Código tem sufixo aleatório; o desconto só conta indicação marcada `pagou` pelo admin |
| Vazamento do banco | Só o **hash SHA-256** do token é guardado; token com 192 bits |
| Token em logs/Referer | Token no **fragmento** (`#t=`), removido da URL ao abrir; envio por header `Authorization` |
| Acesso entre clientes | `GET /api/partner/me` devolve só dados do dono do token |
| Força bruta | 15 falhas/10 min/IP ⇒ 429 (por isolate; WAF segue sendo a autoridade) |
| Admin | `ADMIN_TOKEN` (secret do Worker), comparado em tempo constante |
| Indexação | `noindex` nas páginas + `Disallow` em `robots.txt` |
| Injeção | SQL só com `bind`; entradas validadas com zod; código `[a-z0-9_-]{1,32}` |

Sem `DB` ou `ADMIN_TOKEN` configurados, as rotas respondem 503 e o resto do site não é afetado.

## 4. API (todas `no-store`)

| Rota | Auth | Função |
|---|---|---|
| `GET /api/partner/me` | token do parceiro | resumo + indicações do parceiro |
| `GET/POST /api/admin/partners` | admin | listar / criar (devolve token uma vez) |
| `POST /api/admin/partners/update` · `/rotate` | admin | plano/ativo · novo token |
| `GET/POST /api/admin/referrals` | admin | listar / registrar |
| `POST /api/admin/referrals/update` | admin | status e valor mensal |
| `GET/POST /api/admin/settings` | admin | regras do desconto |

## 5. Ativação (uma vez, na conta Cloudflare)

```bash
npx wrangler d1 create figcodes-indicacoes          # anote o database_id
# em wrangler.jsonc: "d1_databases": [{ "binding": "DB", "database_name": "figcodes-indicacoes",
#                                       "database_id": "<id>", "migrations_dir": "migrations" }]
npx wrangler d1 migrations apply DB --remote        # cria as tabelas
openssl rand -base64 32                             # gere o token de admin
npx wrangler secret put ADMIN_TOKEN                 # cole o token gerado
pnpm types                                          # regenera worker-configuration.d.ts
```

Depois, `push` na `main` publica. Free tier do D1 (5 M leituras e 100 k escritas por dia) sobra.
