import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import WhatsUpLeadsSection from "@/components/WhatsUpLeadsSection";
import WhatsUpLeadsPricingSection from "@/components/WhatsUpLeadsPricingSection";
import WhatsUpLeadsScreens from "@/components/product/WhatsUpLeadsScreens";
import { whatsappLink } from "@/lib/site";

const capabilities = [
  {
    title: "Fila de envio",
    body: "Mensagens saem em ritmo controlado, com pausa possível no meio da campanha.",
  },
  {
    title: "Opt-out automático",
    body: "Quem pede para sair não recebe de novo. O registro fica no histórico.",
  },
  {
    title: "Relatório de entrega",
    body: "Enviado, entregue, lido e respondido — por lista e por período.",
  },
  {
    title: "Atendimento conectado",
    body: "A resposta do cliente não morre no disparo: cai na caixa de entrada da equipe.",
  },
];

const steps = [
  {
    title: "Conectar o número",
    body: "A gente configura a conexão e valida o envio com uma lista pequena.",
  },
  {
    title: "Organizar a lista",
    body: "Importação com consentimento registrado. Segmentação por etiqueta ou origem.",
  },
  {
    title: "Disparar e medir",
    body: "Campanha roda com relatório em tempo real. Ajuste de texto e horário entre envios.",
  },
];

const WhatsUpLeadsPage = () => {
  return (
    <div className="pt-0">
      <WhatsUpLeadsSection />

      <section id="telas" className="border-b border-line bg-paper py-20 md:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="kicker reveal">Por dentro do sistema</p>
              <h2 className="reveal mt-4 max-w-[26ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
                A campanha inteira, do rascunho ao clique.
              </h2>
            </div>
            <p className="reveal max-w-[38ch] text-[15px] leading-relaxed text-ink/55">
              Telas do WhatsUpLeads em produção: campanha, instâncias, modelos, importação e
              supressão de quem pediu para sair.
            </p>
          </div>

          <div className="reveal mt-10">
            <WhatsUpLeadsScreens />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="wrap">
          <h2 className="reveal max-w-[24ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            O que muda na operação do disparo.
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-0 sm:grid-cols-2">
            {capabilities.map((item) => (
              <div key={item.title} className="reveal border-t border-line py-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                  <Check className="h-4 w-4 text-signal" aria-hidden />
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[46ch] text-[15px] leading-relaxed text-ink/60">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <Link
            to="/whatsupleads/funcionalidades"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-signal hover:text-signal-dark"
          >
            Ver todas as funcionalidades, tela por tela
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-paper py-20 md:py-24">
        <div className="wrap">
          <p className="kicker reveal">Implantação</p>
          <h2 className="reveal mt-4 max-w-[22ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            Três passos até a primeira campanha.
          </h2>
          <ol className="mt-10 grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="reveal">
                <span className="font-mono text-[11px] tabular-nums text-signal">0{index + 1}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 max-w-[36ch] text-[15px] leading-relaxed text-ink/60">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhatsUpLeadsPricingSection />

      <section className="bg-ink py-16 text-white md:py-20">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="max-w-[22ch] font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
              Quer ver funcionando com a sua lista?
            </h2>
            <p className="mt-2 max-w-[46ch] text-white/60">
              Uma demonstração com dados seus responde mais que qualquer apresentação.
            </p>
          </div>
          <a
            href={whatsappLink("Olá! Quero uma demonstração do WhatsUpLeads com a minha lista.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            Pedir demonstração
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </section>
    </div>
  );
};

export default WhatsUpLeadsPage;
