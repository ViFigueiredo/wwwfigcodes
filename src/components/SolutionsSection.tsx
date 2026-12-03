import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import CampaignPreview from "@/components/CampaignPreview";
import InboxSketch from "@/components/product/InboxSketch";
import { whatsappLink } from "@/lib/site";

const products = [
  {
    id: "whatsupleads",
    name: "WhatsUpLeads",
    tagline: "Disparo de WhatsApp com controle, não com bloqueio.",
    description:
      "Hub de envio e automação para campanhas e atendimento em massa. Segmentação, fila de envio, opt-out automático e relatório de entrega — no mesmo lugar.",
    bullets: [
      "Campanhas segmentadas por lista e etiqueta",
      "Opt-out tratado automaticamente",
      "Relatório de entrega, leitura e resposta",
    ],
    href: "/whatsupleads",
    cta: "Conhecer o WhatsUpLeads",
    visual: "campaign" as const,
  },
  {
    id: "figchat",
    name: "Figchat",
    tagline: "Um número, vários atendentes, nenhuma conversa perdida.",
    description:
      "Caixa de entrada compartilhada com fila, etiqueta, histórico e atribuição. Sua equipe atende junto, sem passar o celular de mão em mão.",
    bullets: [
      "Fila e distribuição automática de conversas",
      "Histórico e etiqueta por contato",
      "Funciona com o número que você já usa",
    ],
    href: "/figchat",
    cta: "Conhecer o Figchat",
    visual: "inbox" as const,
  },
];

const SolutionsSection = () => {
  return (
    <section id="solucoes" className="bg-paper py-20 md:py-28">
      <div className="wrap">
        <div className="max-w-[58ch]">
          <p className="kicker reveal">Produtos Figcodes</p>
          <h2 className="reveal mt-4 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            Sistema pronto para o que não dá para improvisar.
          </h2>
          <p className="reveal mt-4 leading-relaxed text-ink/65">
            Dois produtos em operação, com implantação feita pela mesma equipe que constrói
            automação sob medida.
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {products.map((product, index) => (
            <article
              key={product.id}
              className="reveal grid items-center gap-8 md:grid-cols-12 md:gap-12"
            >
              <div className={index % 2 === 1 ? "md:col-span-5 md:order-2" : "md:col-span-5"}>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                  {product.name}
                </h3>
                <p className="mt-2 font-display text-xl leading-snug text-ink/80">
                  {product.tagline}
                </p>
                <p className="mt-4 leading-relaxed text-ink/60">{product.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {product.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-[15px] text-ink/75">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <Link
                  to={product.href}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-signal hover:text-signal-dark"
                >
                  {product.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>

              <div className={index % 2 === 1 ? "md:col-span-7 md:order-1" : "md:col-span-7"}>
                {product.visual === "campaign" ? <CampaignPreview /> : <InboxSketch />}
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-14 flex flex-col items-start gap-4 border-t border-ink/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch] text-ink/70">
            Precisa de algo específico, que nenhum dos dois cobre? É o tipo de projeto que a gente
            mais faz.
          </p>
          <a
            href={whatsappLink("Olá! Preciso de um sistema específico para minha empresa.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dark shrink-0"
          >
            Contar meu caso
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
