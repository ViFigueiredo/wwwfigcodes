import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const navLinks = [
  { id: "servicos", label: "Serviços" },
  { id: "solucoes", label: "Produtos" },
  { id: "processo", label: "Como funciona" },
  { id: "sobre", label: "Sobre" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 border-b backdrop-blur ${
        scrolled
          ? "border-white/10 bg-ink shadow-[0_10px_30px_-22px_rgba(0,0,0,.9)]"
          : "border-transparent bg-ink/95"
      }`}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Figcodes, página inicial">
          <img
            src="/logo.png"
            alt=""
            className="h-7 w-auto brightness-0 invert"
            width={140}
            height={28}
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {navLinks.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              className="text-[15px] text-white/70 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-signal px-4 py-2.5 text-sm text-white hover:bg-signal-dark"
          >
            Falar agora
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded text-white md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div id="menu-mobile" className="pop-in border-t border-white/10 bg-ink md:hidden">
          <nav className="wrap flex flex-col py-4" aria-label="Menu móvel">
            {navLinks.map((item) => (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                className="border-b border-white/10 py-4 font-display text-2xl font-semibold text-white"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5"
            >
              Falar no WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
