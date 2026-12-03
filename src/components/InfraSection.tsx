import type { CSSProperties } from "react";
import { Check } from "lucide-react";

const items = [
  {
    title: "Servidores dedicados",
    body: "Cada cliente no seu próprio ambiente, sem dividir recurso com estranho.",
  },
  {
    title: "Backups automáticos",
    body: "Cópia rotineira e redundante. Restauração testada, não prometida.",
  },
  {
    title: "Cloudflare na borda",
    body: "DNS, proteção e cache para o site responder rápido e aguentar pico.",
  },
  {
    title: "SSL/HTTPS",
    body: "Criptografia em todos os sistemas, do formulário ao painel.",
  },
  {
    title: "Pagamento online",
    body: "Cobrança integrada ao fluxo, sem conciliação manual no fim do mês.",
  },
  {
    title: "Suporte com nome",
    body: "Quem construiu atende. Sem fila de ticket e sem script de resposta.",
  },
];

const InfraSection = () => {
  return (
    <section className="border-y border-line bg-white py-20 md:py-24">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="kicker reveal">A parte chata está resolvida</p>
          <h2 className="reveal mt-4 max-w-[18ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            Infraestrutura não é o seu problema. É o nosso.
          </h2>
          <p className="reveal mt-4 max-w-[40ch] leading-relaxed text-ink/65">
            Servidor, backup, certificado e monitoramento entram no projeto. Você recebe o sistema
            funcionando e a garantia de quem opera.
          </p>
        </div>

        <ul className="grid gap-x-10 gap-y-0 sm:grid-cols-2 md:col-span-7 md:pt-8">
          {items.map((item, index) => (
            <li
              key={item.title}
              className="reveal border-t border-line py-5"
              style={{ "--d": `${index * 50}ms` } as CSSProperties}
            >
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                <Check className="h-4 w-4 text-signal" aria-hidden />
                {item.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink/60">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default InfraSection;
