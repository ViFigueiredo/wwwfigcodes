import { useState, type ReactNode } from "react";

type Screen = {
  id: string;
  label: string;
  hint: string;
  render: () => ReactNode;
};

type MockAppProps = {
  screens: Screen[];
  title: string;
  subtitle?: string;
};

/** Moldura de "janela de sistema" com abas de tela — usada nas páginas de produto. */
const MockApp = ({ screens, title, subtitle }: MockAppProps) => {
  const [active, setActive] = useState(0);
  const current = screens[active];

  return (
    <div>
      <div role="tablist" aria-label={`Telas de ${title}`} className="flex flex-wrap gap-2">
        {screens.map((screen, index) => (
          <button
            key={screen.id}
            type="button"
            role="tab"
            aria-selected={index === active}
            onClick={() => setActive(index)}
            className={`rounded border px-3.5 py-2 text-[13px] font-semibold transition-colors ${
              index === active
                ? "border-ink bg-ink text-white"
                : "border-line bg-white text-ink/60 hover:border-ink/30 hover:text-ink"
            }`}
          >
            {screen.label}
          </button>
        ))}
      </div>

      <div className="mt-3 overflow-hidden rounded-lg border border-line bg-white shadow-[0_24px_70px_-40px_rgba(6,13,24,.45)]">
        <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          </div>
          <p className="truncate text-[12px] text-ink/45">
            {title} · <span className="text-ink/60">{subtitle ?? current.hint}</span>
          </p>
        </div>
        {current.render()}
      </div>
      <p className="mt-2 text-[11px] text-ink/40" aria-live="polite">
        Tela: {current.hint}. Interface baseada no sistema em produção.
      </p>
    </div>
  );
};

export default MockApp;
