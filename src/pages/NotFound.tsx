import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center bg-ink px-5 text-white">
    <div className="max-w-md text-center">
      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-signal-bright">
        Erro 404
      </p>
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em]">
        Essa página não existe.
      </h1>
      <p className="mt-3 text-white/60">
        O endereço pode ter mudado. Volte para a home ou fale com a gente.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/" className="btn-primary">
          Voltar para a home
        </Link>
        <a
          href="https://wa.me/558182180172"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-light"
        >
          Falar no WhatsApp
        </a>
      </div>
    </div>
  </div>
);

export default NotFound;
