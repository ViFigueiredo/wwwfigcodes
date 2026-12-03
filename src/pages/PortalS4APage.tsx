import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { whatsappLink } from "@/lib/site";

const modules = [
  "Gestão financeira",
  "Controle de estoque em tempo real",
  "RH e departamento pessoal",
  "Dashboards gerenciais",
];

const PortalS4APage = () => {
  return (
    <div className="bg-paper pb-20 pt-[68px]">
      <div className="wrap max-w-3xl py-14">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink/55 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Voltar para a home
        </Link>

        <p className="kicker mt-10">Produto Figcodes</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl">
          Portal S4A
        </h1>
        <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-ink/70">
          Visão 360º da operação: vendas, financeiro, estoque e pessoas na mesma plataforma.
        </p>

        <div className="mt-10 rounded-lg border border-line bg-white p-6 sm:p-8">
          <p className="leading-relaxed text-ink/70">
            O Portal S4A integra as áreas que normalmente vivem em planilhas separadas. Cada setor
            trabalha na mesma base, com permissão própria e registro do que mudou.
          </p>

          <ul className="mt-6 grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
            {modules.map((module) => (
              <li key={module} className="flex items-start gap-2.5 text-[15px] text-ink/75">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
                {module}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
            <a
              href={whatsappLink("Olá! Quero conhecer o Portal S4A.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Falar sobre o Portal S4A
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <Link to="/#solucoes" className="btn-outline">
              Ver outros produtos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalS4APage;
