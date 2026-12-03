import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import FigchatScreens from "@/components/product/FigchatScreens";
import WhatsUpLeadsScreens from "@/components/product/WhatsUpLeadsScreens";
import { whatsappLink } from "@/lib/site";

type Feature = { title: string; body: string; screen: string };

type ProductKey = "figchat" | "whatsupleads";

const content: Record<
  ProductKey,
  {
    name: string;
    href: string;
    lead: string;
    pitch: string;
    screens: () => ReactNode;
    features: Feature[];
  }
> = {
  figchat: {
    name: "Figchat",
    href: "/figchat",
    lead: "Multiatendimento no WhatsApp",
    pitch:
      "Caixa de entrada, gestão de equipe, automação, SLA, integrações e app mobile. O sistema inteiro de atendimento, tela por tela.",
    screens: () => <FigchatScreens />,
    features: [
      {
        title: "Caixa de entrada compartilhada",
        body: "Minhas, não atribuídas e todas. Vários atendentes no mesmo número, cada conversa com um dono — sem atender o mesmo cliente duas vezes.",
        screen: "Caixa de entrada",
      },
      {
        title: "Atribuição e transferência",
        body: "A conversa sai da fila quando alguém assume e pode ser transferida entre atendente e time sem perder o histórico.",
        screen: "Caixa de entrada",
      },
      {
        title: "Chat interno",
        body: "Conversa entre atendentes e times dentro do próprio painel, com o cliente fora dela. Tirar dúvida não exige sair para outro aplicativo.",
        screen: "Chat interno",
      },
      {
        title: "Contato com histórico",
        body: "Telefone, e-mail, empresa, atributos, etiquetas, notas internas e conversas anteriores no painel ao lado do chat — sem abrir outra aba.",
        screen: "Contatos",
      },
      {
        title: "Agentes e disponibilidade",
        body: "Status por atendente, conversas abertas, tempo de primeira resposta e assentos do plano em uma única lista.",
        screen: "Agentes",
      },
      {
        title: "Times e distribuição automática",
        body: "Fila separada por assunto, cada uma com seu time. Regra de etiqueta ou horário decide para onde a conversa vai antes de um humano olhar.",
        screen: "Times",
      },
      {
        title: "Funções personalizadas",
        body: "Permissão por módulo além do papel padrão: o visualizador só lê, o atendente responde, o supervisor vê relatório de todos.",
        screen: "Funções",
      },
      {
        title: "Automação quando/então",
        body: "Regra disparada por evento da conversa — mensagem contém boleto, cliente sem resposta há 24h, fora do horário — com ação de etiquetar, atribuir ou responder.",
        screen: "Automação",
      },
      {
        title: "Macros",
        body: "Várias ações em um clique: resolver, etiquetar, transferir e deixar nota em série. Fechamento de conversa deixa de ser três cliques por cliente.",
        screen: "Macros",
      },
      {
        title: "SLA por caixa de entrada",
        body: "Prazo de primeira resposta e de resolução por fila, com percentual cumprido. Estouro aparece na lista e entra no relatório do time.",
        screen: "SLA",
      },
      {
        title: "Fluxos de conversa",
        body: "Triagem antes da fila humana: saudação, menu de assunto, classificação e encaminhamento. O atendente recebe a conversa já etiquetada.",
        screen: "Fluxos de conversa",
      },
      {
        title: "Respostas prontas",
        body: "Texto padrão por atalho \"/\" no campo de mensagem, com o que mais se repete já escrito.",
        screen: "Caixa de entrada",
      },
      {
        title: "Múltiplas caixas de entrada",
        body: "Separe por produto, campanha ou origem do lead. Cada caixa com seu time, seu SLA e sua distribuição.",
        screen: "Caixa de entrada",
      },
      {
        title: "Integrações",
        body: "Slack, Linear, webhook, Google Sheets, Shopify e Zapier. Aviso de conversa nova, abertura de chamado e exportação sem planilha manual.",
        screen: "Integrações",
      },
      {
        title: "Apps de dashboard",
        body: "Painel próprio embutido ao lado da conversa: pedido, fatura, ficha de crédito. O atendente vê o dado do cliente sem copiar e colar telefone.",
        screen: "Apps de dashboard",
      },
      {
        title: "App mobile",
        body: "Android e iOS com a mesma caixa de entrada: conversas atribuídas, resposta rápida e notificação de mensagem nova.",
        screen: "App mobile",
      },
      {
        title: "Relatórios",
        body: "Conversas abertas, primeira resposta, resolução e CSAT por período, com desempenho por atendente e exportação em CSV.",
        screen: "Relatórios",
      },
      {
        title: "Notas internas",
        body: "Recado entre atendentes dentro da conversa, invisível para o cliente. O contexto fica onde a conversa acontece.",
        screen: "Caixa de entrada",
      },
      {
        title: "Histórico e auditoria",
        body: "Quem respondeu, quando e o que foi dito, com a mensagem de cada evento registrada.",
        screen: "Relatórios",
      },
    ],
  },
  whatsupleads: {
    name: "WhatsUpLeads",
    href: "/whatsupleads",
    lead: "Disparo de WhatsApp com controle",
    pitch:
      "Campanha com fila, rodadas, rotação de instâncias, modelos aprovados e relatório de entrega por rodada. O disparo que dá para auditar depois.",
    screens: () => <WhatsUpLeadsScreens />,
    features: [
      {
        title: "Campanhas com fila controlada",
        body: "Rascunho, agendada, em execução, pausada, concluída. Progresso por campanha e pausa no meio sem perder o que já saiu.",
        screen: "Campanhas",
      },
      {
        title: "Instâncias e aquecimento",
        body: "Cada número com o tipo de conexão, delay, limite diário e consumo. Número novo entra em aquecimento antes de receber campanha grande.",
        screen: "Instâncias",
      },
      {
        title: "Rotação de instâncias",
        body: "Distribuição round robin, aleatória ou por peso entre os números conectados, sejam conexões oficiais ou externas de terceiros.",
        screen: "Campanhas",
      },
      {
        title: "Delay por provedor",
        body: "Ritmo diferente por tipo de conexão: oficial sem intervalo, externa entre 90 e 240 segundos por envio. Configurável por campanha.",
        screen: "Campanhas",
      },
      {
        title: "Modelos de mensagem",
        body: "Template aprovado com variáveis e botões, mais texto gerado com IA para variar a mensagem e reduzir repetição idêntica.",
        screen: "Modelos de mensagem",
      },
      {
        title: "Importação de listas",
        body: "CSV com mapeamento de coluna, validação de número, duplicidade e opt-out antes de a campanha começar.",
        screen: "Importar lista",
      },
      {
        title: "Rodadas",
        body: "A mesma lista dividida em rodadas, cada uma com o próprio histórico de enviadas, entregues e falhas.",
        screen: "Resultado do disparo",
      },
      {
        title: "Opt-out e supressão",
        body: "Quem pede para sair fica bloqueado em todas as campanhas, não só naquela lista. Número sem WhatsApp é marcado como inválido.",
        screen: "Contatos e opt-out",
      },
      {
        title: "Relatório por rodada",
        body: "Enviadas, entregues, lidas, cliques, respostas e erros — e cliques por botão quando a campanha usa template interativo.",
        screen: "Resultado do disparo",
      },
      {
        title: "Origem do contato",
        body: "Cada lead guarda de onde veio: importação, WhatsApp, site ou indicação. É o corte que mostra qual origem converte.",
        screen: "Contatos e opt-out",
      },
    ],
  },
};

const ProductFeaturesPage = ({ product }: { product: ProductKey }) => {
  const data = content[product];
  const other = product === "figchat" ? content.whatsupleads : content.figchat;

  return (
    <div>
      <section className="bg-ink pt-[68px] text-white">
        <div className="wrap py-14 md:py-20">
          <Link
            to={data.href}
            className="inline-flex items-center gap-2 text-[13px] text-white/50 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            {data.name}
          </Link>
          <p className="kicker mt-6 text-signal-bright">{data.lead}</p>
          <h1 className="mt-4 max-w-[22ch] font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] sm:text-5xl">
            O que o {data.name} faz, tela por tela.
          </h1>
          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-white/70">{data.pitch}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(`Olá! Quero uma demonstração do ${data.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Pedir demonstração
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <Link to={data.href} className="btn-light">
              Ver planos e preços
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-16 md:py-20">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="kicker reveal">As telas</p>
              <h2 className="reveal mt-3 max-w-[24ch] font-display text-2xl font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-3xl">
                Troque de aba para ver cada parte do sistema.
              </h2>
            </div>
            <p className="reveal max-w-[38ch] text-[15px] leading-relaxed text-ink/55">
              Interface baseada no sistema em produção, com dados de exemplo.
            </p>
          </div>
          <div className="reveal mt-8">{data.screens()}</div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="wrap">
          <h2 className="reveal max-w-[26ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            {data.features.length} funcionalidades em uso hoje.
          </h2>
          <div className="mt-10 grid gap-x-12 gap-y-0 md:grid-cols-2">
            {data.features.map((feature, index) => (
              <div key={feature.title} className="reveal border-t border-line py-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] tabular-nums text-ink/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">{feature.title}</h3>
                </div>
                <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-ink/60">
                  {feature.body}
                </p>
                <p className="mt-2 text-[12px] text-ink/55">
                  Onde aparece: <span className="font-medium text-ink/75">{feature.screen}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-14">
        <div className="wrap flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-[46ch] text-ink/70">
            O outro produto da casa: <span className="font-semibold text-ink">{other.name}</span> —{" "}
            {other.lead.toLowerCase()}.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to={`${other.href}/funcionalidades`} className="btn-outline">
              Ver funcionalidades
            </Link>
            <Link to={other.href} className="btn-dark">
              Conhecer {other.name}
              <Check className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="max-w-[26ch] font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
            Quer ver com os seus dados, não com exemplo?
          </h2>
          <a
            href={whatsappLink(`Olá! Quero ver o ${data.name} com os meus dados.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            Falar no WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </section>
    </div>
  );
};

export default ProductFeaturesPage;
