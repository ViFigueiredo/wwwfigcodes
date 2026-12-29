import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, whatsappLink } from "@/lib/site";

const columns = [
  {
    title: "Serviços",
    links: [
      { label: "Chatbot com IA", href: "/#servicos" },
      { label: "Multiatendimento", href: "/#servicos" },
      { label: "Automação de processos", href: "/#servicos" },
      { label: "Sites e landing pages", href: "/#servicos" },
    ],
  },
  {
    title: "Produtos",
    links: [
      { label: "WhatsUpLeads", href: "/whatsupleads" },
      { label: "Figchat", href: "/figchat" },
      { label: "Portal S4A", href: "/portal-s4a" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" className="inline-flex items-center" aria-label="Figcodes, página inicial">
              <img
                src="/logo.png"
                alt="Figcodes"
                className="h-8 w-auto brightness-0 invert"
                width={109}
                height={32}
                loading="lazy"
              />
            </Link>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-white/55">
              Automação, atendimento e sistemas sob medida para empresas que não podem perder
              cliente por demora.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-signal-bright hover:text-white"
            >
              Falar no WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/40">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-[15px] text-white/65 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/40">
              Contato
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/65">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href="tel:+5581982180172" className="hover:text-white">
                  (81) 98218-0172
                </a>
              </li>
              <li className="text-white/45">Recife, PE</li>
              <li className="text-white/45">Seg a sex, 9h–18h · Sáb, 8h–12h</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-[13px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Figcodes · CNPJ 59.682.924/0001-68</p>
          <div className="flex gap-6">
            <Link to="/politica-de-privacidade" className="hover:text-white">
              Política de Privacidade
            </Link>
            <Link to="/termos-de-uso" className="hover:text-white">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
