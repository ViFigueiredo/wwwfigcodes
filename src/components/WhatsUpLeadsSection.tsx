import { ArrowUpRight, Check } from "lucide-react";
import CampaignPreview from "@/components/CampaignPreview";
import { whatsappLink } from "@/lib/site";

const WhatsUpLeadsSection = () => {
  return (
    <section className="relative overflow-hidden bg-ink pt-[68px] text-white">
      <div className="wrap grid items-center gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-6">
          <p className="kicker reveal text-signal-bright">Produto Figcodes</p>
          <h1 className="reveal mt-5 max-w-[16ch] font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] sm:text-5xl">
            Disparo de WhatsApp com controle, não com bloqueio.
          </h1>
          <p className="reveal mt-5 max-w-[50ch] text-lg leading-relaxed text-white/70">
            Segmentação, fila de envio, opt-out automático e relatório de entrega. Campanha que
            você consegue auditar depois — não só disparar e torcer.
          </p>

          <ul className="reveal mt-6 space-y-2.5 text-[15px] text-white/75">
            {[
              "Lista com consentimento organizado",
              "Opt-out tratado sem intervenção manual",
              "Resposta do cliente cai no atendimento",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-bright" aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink("Olá! Quero conhecer o WhatsUpLeads.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Quero testar
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </a>
            <a href="#planos" className="btn-light">
              Ver planos
            </a>
          </div>
        </div>

        <div className="reveal md:col-span-6">
          <CampaignPreview />
        </div>
      </div>
    </section>
  );
};

export default WhatsUpLeadsSection;
