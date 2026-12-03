import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check } from "lucide-react";

/** Número que sobe até o valor quando entra na tela. */
const CountUp = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1200);
          setCurrent(Math.round(value * (1 - (1 - t) ** 3)));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{current.toLocaleString("pt-BR")}</span>;
};

const metrics = [
  { label: "Enviadas", value: 4812 },
  { label: "Entregues", value: 4790 },
  { label: "Opt-out", value: 12 },
];

/** Painel de campanha usado como demonstração visual. Dados rotulados como exemplo. */
const CampaignPreview = () => (
  <div className="rounded-lg border border-line bg-white p-5 shadow-[0_18px_50px_-30px_rgba(6,13,24,.4)]">
    <div className="flex items-center justify-between border-b border-line pb-4">
      <div>
        <p className="text-[11px] uppercase tracking-[0.14em] text-ink/45">Campanha</p>
        <p className="font-display text-lg font-semibold text-ink">Reativação · 90 dias</p>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-sm bg-signal-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-signal">
        <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse-dot" aria-hidden />
        enviando
      </span>
    </div>

    <dl className="grid grid-cols-3 gap-3 py-5">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <dt className="text-[11px] uppercase tracking-[0.12em] text-ink/45">{metric.label}</dt>
          <dd className="mt-1 font-display text-2xl font-bold tabular-nums text-ink">
            <CountUp value={metric.value} />
          </dd>
        </div>
      ))}
    </dl>

    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
      <div className="progress-fill h-full w-full rounded-full bg-signal" style={{ "--progress": 0.72 } as CSSProperties} />
    </div>
    <p className="mt-2 text-[12px] text-ink/45">72% da fila processada</p>

    <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-ink/65">
      <li className="flex items-center gap-2">
        <Check className="h-4 w-4 text-signal" aria-hidden />
        Lista com consentimento registrado
      </li>
      <li className="flex items-center gap-2">
        <Check className="h-4 w-4 text-signal" aria-hidden />
        Respostas caem no atendimento
      </li>
    </ul>
    <p className="mt-4 text-[11px] text-ink/40">Exemplo de painel.</p>
  </div>
);

export default CampaignPreview;
