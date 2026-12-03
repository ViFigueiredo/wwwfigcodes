import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const CEOSection = () => {
  return (
    <section id="sobre" className="bg-paper py-20 md:py-24">
      <div className="wrap grid items-center gap-10 md:grid-cols-12 md:gap-14">
        <div className="reveal md:col-span-4">
          <div className="relative overflow-hidden rounded-lg border border-line bg-white">
            <img
              src="/ceo_photo.jpeg"
              alt="Vinicius Figueiredo, fundador da Figcodes"
              className="aspect-[4/5] w-full object-cover object-top"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-12">
              <p className="font-display text-lg font-semibold text-white">Vinicius Figueiredo</p>
              <p className="text-sm text-white/70">Fundador · Figcodes</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-8">
          <p className="kicker reveal">Quem atende</p>
          <h2 className="reveal mt-4 max-w-[24ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            Você fala com quem escreve o código.
          </h2>
          <p className="reveal mt-5 max-w-[60ch] text-lg leading-relaxed text-ink/70">
            A Figcodes nasceu de dentro da operação, não de uma sala de reunião. A gente constrói o
            sistema, implanta e continua por perto quando o processo muda.
          </p>
          <p className="reveal mt-4 max-w-[60ch] leading-relaxed text-ink/60">
            Sem camada de gerente de projeto entre você e a entrega. Sem promessa que não está no
            escopo. Se não der para resolver, a gente diz antes de cobrar.
          </p>
          <a
            href={whatsappLink("Olá, Vinicius! Vim pelo site e queria conversar sobre um projeto.")}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal mt-7 inline-flex items-center gap-2 font-semibold text-signal hover:text-signal-dark"
          >
            Falar direto com o Vinicius
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CEOSection;
