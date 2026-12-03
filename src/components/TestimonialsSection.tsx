import { clientLogos } from "@/lib/site";

const LogoStrip = () => {
  // 4x para a metade do trilho (50%) cobrir a largura visível em telas grandes
  const logos = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];

  return (
    <section aria-label="Clientes" className="border-b border-line bg-white py-8">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink/45">
          Empresas que já operam com a Figcodes
        </p>

        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
            {logos.map((logo, index) => (
              <img
                key={`${logo.name}-${index}`}
                src={logo.src}
                alt={logo.name}
                className="h-10 w-auto max-w-[150px] shrink-0 object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoStrip;
