import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check, Clock3, MessageSquare, UserRound } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const flowSteps = [
  { icon: MessageSquare, label: "Cliente chama no WhatsApp", time: "21:04", tone: "neutral" as const },
  { icon: Check, label: "Bot responde e qualifica", time: "21:04", tone: "signal" as const },
  { icon: UserRound, label: "Vendedor recebe o lead pronto", time: "21:05", tone: "neutral" as const },
];

const HeroSection = () => {
  return (
    <section id="hero-section" className="relative overflow-hidden bg-ink pt-[68px] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 30% 0%, black 0%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse at 30% 0%, black 0%, transparent 78%)",
        }}
      />

      <div className="wrap relative grid items-center gap-14 py-16 md:grid-cols-12 md:gap-10 md:py-24 lg:py-28">
        <div className="md:col-span-7">
          <p className="kicker reveal text-signal-bright">Automação e sistemas sob medida</p>

          <h1 className="reveal mt-5 max-w-[15ch] font-display text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[4.35rem]">
            Seu cliente chamou.
            <br />
            <span className="text-signal-bright">Quem respondeu?</span>
          </h1>

          <p className="reveal mt-6 max-w-[52ch] text-lg leading-relaxed text-white/70">
            A Figcodes coloca atendimento, WhatsApp e processo no automático. Sua equipe para de
            copiar dado de planilha e passa a fechar venda.
          </p>

          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base"
            >
              Falar no WhatsApp
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </a>
            <a href="#processo" className="btn-light text-base">
              Ver como funciona
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
          </div>

          <dl className="reveal mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5 text-sm text-white/55">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-signal-bright" aria-hidden />
              Diagnóstico sem custo
            </div>
            <div className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-signal-bright" aria-hidden />
              Retorno em até 1 dia útil
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-signal-bright" aria-hidden />
              Recife, PE
            </div>
          </dl>
        </div>

        <div className="reveal md:col-span-5">
          <div className="rounded-lg border border-white/15 bg-ink-800 shadow-[0_18px_60px_-24px_rgba(0,0,0,.9)]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full rounded-full bg-signal-bright animate-pulse-dot" />
                </span>
                <span className="text-sm font-medium text-white/85">Atendimento automático</span>
              </div>
              <span className="text-[11px] uppercase tracking-[0.14em] text-white/40">ao vivo</span>
            </div>

            <div className="space-y-4 px-5 py-6">
              <div
                className="msg-in max-w-[85%] rounded-md rounded-bl-sm bg-white px-4 py-3 text-[15px] leading-snug text-ink"
                style={{ "--d": "200ms" } as CSSProperties}
              >
                Oi, vocês entregam hoje no Pina?
                <span className="mt-1 block text-[11px] text-ink/45">21:04</span>
              </div>

              <div
                className="typing-bubble ml-auto flex w-fit items-center gap-2 rounded-md rounded-br-sm border border-white/15 px-3.5 py-2.5 text-white/60"
                style={{ "--d": "900ms" } as CSSProperties}
                aria-hidden
              >
                <span className="typing">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="text-[11px]">respondendo</span>
              </div>

              <div
                className="msg-in ml-auto max-w-[88%] rounded-md rounded-br-sm bg-signal px-4 py-3 text-[15px] leading-snug text-white"
                style={{ "--d": "2600ms" } as CSSProperties}
              >
                Entregamos até 22h. Quer ver o cardápio ou já fechar o pedido?
                <span className="mt-1 block text-[11px] text-white/70">21:04 · automático</span>
              </div>

              <div
                className="msg-in flex flex-wrap gap-2 pt-1"
                style={{ "--d": "3000ms" } as CSSProperties}
              >
                <span className="rounded-sm border border-signal/40 bg-signal/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-signal-bright">
                  lead qualificado
                </span>
                <span className="rounded-sm border border-white/15 px-2.5 py-1 text-[11px] text-white/60">
                  endereço coletado
                </span>
              </div>
            </div>

            <ol className="border-t border-white/10 px-5 py-4">
              {flowSteps.map((step) => (
                <li key={step.label} className="flex items-center gap-3 py-2.5 text-sm">
                  <step.icon
                    className={
                      step.tone === "signal"
                        ? "h-4 w-4 shrink-0 text-signal-bright"
                        : "h-4 w-4 shrink-0 text-white/35"
                    }
                    aria-hidden
                  />
                  <span className={step.tone === "signal" ? "text-white" : "text-white/65"}>
                    {step.label}
                  </span>
                  <span className="ml-auto font-mono text-[11px] tabular-nums text-white/35">
                    {step.time}
                  </span>
                </li>
              ))}
            </ol>

            <p className="border-t border-white/10 px-5 py-3 text-[11px] text-white/35">
              Exemplo de operação. Cada fluxo é desenhado para o processo do cliente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
