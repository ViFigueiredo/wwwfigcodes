import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import FigchatScreens from "@/components/product/FigchatScreens";
import InboxSketch from "@/components/product/InboxSketch";
import { whatsappLink } from "@/lib/site";

const features = [
  {
    title: "Fila compartilhada",
    body: "Minhas, não atribuídas e todas. Vários atendentes no mesmo número, sem conversa repetida ou perdida.",
  },
  {
    title: "Etiquetas e responsável",
    body: "Temperatura, ticket, urgência e dono da conversa visíveis na lista — o time sabe onde olhar primeiro.",
  },
  {
    title: "Contato com histórico",
    body: "Telefone, empresa, etiquetas, notas internas e conversas anteriores no mesmo painel, ao lado do chat.",
  },
  {
    title: "Respostas prontas",
    body: "Atalho por \"/\" no campo de mensagem. Texto padrão sem copiar e colar de outro lugar.",
  },
  {
    title: "Relatório por atendente",
    body: "Primeira resposta, resolução e CSAT por pessoa e por caixa de entrada, com exportação.",
  },
  {
    title: "Múltiplas caixas",
    body: "Separe por produto, campanha ou origem do lead, com distribuição automática entre equipes.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "R$ 390",
    features: ["01 conexão oficial", "01 conexão externa", "01 fluxo de automação"],
  },
  {
    name: "Pro",
    price: "R$ 890",
    features: ["01 conexão oficial", "03 conexões externas", "05 fluxos avançados", "Suporte prioritário"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "R$ 1.990",
    features: [
      "02 conexões oficiais",
      "10 conexões externas",
      "Fluxos ilimitados",
      "IA e automação customizada",
      "Suporte prioritário",
    ],
  },
];

const FigchatPage = () => {
  return (
    <div>
      <section className="bg-ink pt-[68px] text-white">
        <div className="wrap grid items-center gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-6">
            <p className="kicker reveal text-signal-bright">Produto Figcodes</p>
            <h1 className="reveal mt-5 max-w-[16ch] font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] sm:text-5xl">
              Um número. Vários atendentes. Nenhuma conversa perdida.
            </h1>
            <p className="reveal mt-5 max-w-[48ch] text-lg leading-relaxed text-white/70">
              Caixa de entrada compartilhada para quem vende pelo WhatsApp e não pode deixar
              mensagem sem resposta.
            </p>
            <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink("Olá! Quero conhecer o Figchat.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Quero uma demonstração
                <ArrowUpRight className="h-5 w-5" aria-hidden />
              </a>
              <a href="#planos" className="btn-light">
                Ver planos
              </a>
            </div>
          </div>

          <div className="reveal md:col-span-6">
            <InboxSketch />
          </div>
        </div>
      </section>

      <section id="telas" className="border-b border-line bg-paper py-20 md:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="kicker reveal">Por dentro do sistema</p>
              <h2 className="reveal mt-4 max-w-[26ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
                Quatorze telas, da fila ao relatório.
              </h2>
            </div>
            <p className="reveal max-w-[38ch] text-[15px] leading-relaxed text-ink/55">
              Atendimento, gestão de equipe, automação, SLA, integrações e app mobile — as mesmas
              telas do Figchat, com dados de exemplo.
            </p>
          </div>

          <div className="reveal mt-10">
            <FigchatScreens />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="wrap">
          <h2 className="reveal max-w-[24ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            O que o time enxerga quando abre o Figchat.
          </h2>
          <div className="mt-10 grid gap-x-12 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="reveal border-t border-line py-6">
                <h3 className="font-display text-lg font-semibold text-ink">{feature.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink/60">{feature.body}</p>
              </div>
            ))}
          </div>
          <Link
            to="/figchat/funcionalidades"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-signal hover:text-signal-dark"
          >
            Ver todas as funcionalidades, tela por tela
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section id="planos" className="border-y border-line bg-paper py-20 md:py-24">
        <div className="wrap">
          <p className="kicker reveal">Planos</p>
          <h2 className="reveal mt-4 max-w-[22ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            Implantação inclusa em qualquer plano.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`reveal flex h-full flex-col rounded-lg border bg-white p-6 ${
                  plan.popular ? "border-signal" : "border-line"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-ink">{plan.name}</h3>
                  {plan.popular && (
                    <span className="rounded-sm bg-signal-soft px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-signal">
                      Mais escolhido
                    </span>
                  )}
                </div>
                <p className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-ink">
                  {plan.price}
                  <span className="ml-1 text-sm font-normal text-ink/45">/mês</span>
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5 text-[15px] text-ink/70">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(`Olá! Tenho interesse no plano ${plan.name} do Figchat.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 ${plan.popular ? "btn-primary" : "btn-outline"}`}
                >
                  Escolher plano
                </a>
              </div>
            ))}
          </div>
          <p className="reveal mt-6 text-[13px] text-ink/45">
            Conexão extra: R$ 150/mês (oficial) ou R$ 70/mês (externa). Setup de servidor, ambientes,
            treinamento e primeiro fluxo inclusos.
          </p>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="max-w-[24ch] font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
            Coloque sua equipe no mesmo número hoje.
          </h2>
          <a
            href={whatsappLink("Olá! Quero colocar minha equipe no Figchat.")}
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

export default FigchatPage;
