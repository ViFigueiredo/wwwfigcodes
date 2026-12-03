# Figcodes — Design System

## Produto
Software house de Recife que automatiza atendimento e processos de PMEs: chatbot,
multiatendimento, automação, IA, sites e disparo de WhatsApp (WhatsUpLeads).
Quem decide é dono de PME, no celular, avaliando risco e retorno — não tecnologia.

## Mundo visual
"Papel de engenharia com corrente ligada": papel frio, tinta marinho, linhas de 1px,
diagramas como material gráfico, verde-sinal só onde há ação ou máquina funcionando.
Recusa o gradiente azul-roxo de SaaS e o card de ícone + título + texto.

## Tokens
- ink `#060D18` (fundo escuro), ink-800 `#0B1729`, ink-700 `#13233A`
- paper `#F5F7F9`, linha `#E1E6EC`
- signal `#0A7D57` (ação), signal-dark `#076B4A`, signal-soft `#E4F3EC`, bright `#2FD39A`
- Tipografia: Bricolage Grotesque (display, 600-800, tracking -0.03em) + Archivo (texto)
- Raio 4px em controles, 8px em painéis. Sombra sempre com offset (0 1px / 0 18px), nunca halo.

## Regras
- Uma cor de ação: verde-sinal. Azul marinho é campo, não botão.
- Verde nunca como texto pequeno sobre branco abaixo de 16px sem peso 600.
- Seções alternam paper e ink; CTA final sempre em ink.
- Movimento: uma coreografia (fluxo do hero) + reveal curto por seção. `prefers-reduced-motion` desliga tudo.
- Nada de gradiente em texto, vidro decorativo, borda colorida lateral, card dentro de card.
- Ícone só quando substitui uma palavra; nunca como enfeite de card.
- Prova = logos reais, preço publicado, tela do produto reconstruída em React com dados fictícios. Sem número inventado.
- Toda simulação leva rótulo "exemplo".
- Nome de provedor não oficial de WhatsApp (WAHA, WuzAPI, Evolution, Baileys) nunca aparece no site: fale "conexão oficial" e "conexão externa de terceiros".

## Telas de produto
`src/components/product/` reconstrói as telas reais dos sistemas (Figchat ← Chatwoot; WhatsUpLeads),
em vez de colar print. Regras:
- Estrutura e rótulos copiados do frontend em produção (abas "Minhas / Não atribuídas / Todos",
  status "Aberta / Resolvida / Pendente", colunas "Campanha / Status / Progresso / Criada em").
- Dados fictícios de Recife, sem telefone/e-mail real de cliente. Rodapé do frame diz
  "Interface baseada no sistema em produção".
- Uma tela por aba, altura fixa (~470px) para a seção não pular ao trocar.
- Colunas somem por breakpoint: mobile mostra só a conversa / a tabela essencial.
- Paleta do produto (cinza + azul no Figchat, slate + verde no WhatsUpLeads) é permitida
  dentro do frame; fora dele vale só a paleta do site.
- Página dedicada: `/<produto>/funcionalidades` (ver `ProductFeaturesPage.tsx`) abre com
  hero curto, mostra as telas em abas e em seguida a lista numerada de funcionalidades com
  "Onde aparece: <tela>". A home usa só esboço em React — nenhuma foto estática de sistema.

## Motion
Referência: kit de animação de Emil Kowalski (`animate`, `choreograph`, `review-animations`)
+ vocabulário já usado nos produtos Figcodes (Chatwoot e WhatsUpLeads).

- Curvas: `--ease-out: cubic-bezier(.23,1,.32,1)` (entrada), `--ease-in-out: cubic-bezier(.77,0,.175,1)`
  (movimento em tela). `linear` só para progresso e marquee.
- Entrada de seção: opacity + translateY 14px, 520ms `--ease-out`, stagger 50–70ms por item (`--d`).
- Hero (explicação, roda 1x): cliente 200ms → "respondendo" 900ms (dots 1.2s) → resposta 2600ms → badges 3000ms. 420ms por mensagem.
- Painel de campanha (WhatsUpLeads): números sobem em 1200ms com ease-out cúbico; barra `scaleX` 900ms.
- Navbar: cor/borda/sombra em 180ms ao passar de 8px de scroll. Altura nunca anima.
- Press em botão: `scale(.97)` 160ms. Hover só sob `@media (hover:hover) and (pointer:fine)`.
- Entrada de FAB/menu: `pop-in` 300ms (`scale .94` + opacity).
- Proibido: `transition: all`, `scale(0)`, `ease-in` em UI, animar width/height/margem.
- `prefers-reduced-motion`: mantém opacity/cor, remove deslocamento; contadores saltam para o valor final.
