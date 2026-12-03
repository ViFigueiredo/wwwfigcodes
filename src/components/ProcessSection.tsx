import type { CSSProperties } from "react";

const steps = [
  {
    title: "Diagnóstico",
    body: "Uma conversa para achar onde o processo trava e quanto isso custa por mês.",
    marker: "Conversa de 30 min",
  },
  {
    title: "Desenho",
    body: "Fluxo, telas e escopo fechados antes da primeira linha de código. Você aprova.",
    marker: "Escopo assinado",
  },
  {
    title: "Construção",
    body: "Entregas curtas, testadas com dado real. Nada de caixa-preta por três meses.",
    marker: "Entrega por etapa",
  },
  {
    title: "Operação",
    body: "Monitoramento, ajuste e suporte. O robô não fica sozinho depois do go-live.",
    marker: "Acompanhamento",
  },
];

const ProcessSection = () => {
  return (
    <section id="processo" className="bg-ink py-20 text-white md:py-28">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="kicker reveal text-signal-bright">Como funciona</p>
            <h2 className="reveal mt-4 max-w-[22ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-4xl">
              Do processo bagunçado ao fluxo que roda sozinho.
            </h2>
          </div>
          <p className="reveal max-w-[40ch] text-white/70 md:col-span-5 md:justify-self-end">
            Sem consultoria de gaveta. O diagnóstico vira escopo, o escopo vira sistema em
            operação.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="reveal"
              style={{ "--d": `${index * 70}ms` } as CSSProperties}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tabular-nums text-signal-bright">
                  0{index + 1}
                </span>
                <h3 className="font-display text-xl font-semibold tracking-[-0.01em]">
                  {step.title}
                </h3>
              </div>
              <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-white/70">
                {step.body}
              </p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-white/55">
                {step.marker}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSection;
