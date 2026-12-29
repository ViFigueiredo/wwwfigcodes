import { useCallback, useEffect, useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNoIndex } from "@/hooks/use-noindex";
import { AuthError, STATUS_LABEL, fetchPartner, money, partnerLink, type PartnerView } from "@/lib/partnersApi";
import { showError, showSuccess } from "@/utils/toast";

const KEY = "figcodes_partner_token";

/** O token vem no fragmento (#t=...): não é enviado ao servidor nem a logs/referrers. */
function readToken(): string | null {
  const fromHash = new URLSearchParams(window.location.hash.slice(1)).get("t");
  try {
    if (fromHash) {
      sessionStorage.setItem(KEY, fromHash);
      history.replaceState(null, "", window.location.pathname);
      return fromHash;
    }
    return sessionStorage.getItem(KEY);
  } catch {
    return fromHash;
  }
}

const PartnerPage = () => {
  useNoIndex("Programa de indicação");
  const [state, setState] = useState<"loading" | "denied" | "error" | "ok">("loading");
  const [data, setData] = useState<PartnerView | null>(null);

  const load = useCallback(async () => {
    const token = readToken();
    if (!token) return setState("denied");
    try {
      setData(await fetchPartner(token));
      setState("ok");
    } catch (error) {
      setState(error instanceof AuthError ? "denied" : "error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const link = data ? partnerLink(data.partner.code) : "";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      showSuccess("Link copiado.");
    } catch {
      showError("Não foi possível copiar. Selecione o link e copie manualmente.");
    }
  };

  return (
    <section className="min-h-[70vh] bg-paper pb-20 pt-28">
      <div className="wrap max-w-3xl">
        {state === "loading" && <p className="text-ink/60">Carregando…</p>}

        {state === "denied" && (
          <div>
            <h1 className="font-display text-3xl font-bold text-ink">Acesso restrito</h1>
            <p className="mt-3 text-ink/65">
              Use o link pessoal que a Figcodes enviou para você. Se ele não funciona mais, peça um novo.
            </p>
          </div>
        )}

        {state === "error" && (
          <div>
            <h1 className="font-display text-3xl font-bold text-ink">Algo deu errado</h1>
            <p className="mt-3 text-ink/65">Não foi possível carregar agora. Tente de novo em instantes.</p>
            <Button className="mt-4" onClick={() => void load()}>Tentar de novo</Button>
          </div>
        )}

        {state === "ok" && data && (
          <>
            <p className="kicker">Programa de indicação</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">Olá, {data.partner.name}</h1>
            <p className="mt-3 text-ink/65">
              Cada empresa que você indicar e que começar a pagar gera {data.rules.discountPct}% de desconto no seu
              plano, até {data.rules.capPct}%.
            </p>

            <div className="mt-8 rounded-lg border border-line bg-white p-5">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink/60">Seu link de indicação</p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  readOnly
                  aria-label="Seu link de indicação"
                  value={link}
                  onFocus={(e) => e.currentTarget.select()}
                  className="h-11 flex-1 rounded border border-line bg-paper px-3 text-[15px] text-ink"
                />
                <Button onClick={() => void copy()} className="h-11">
                  <Copy className="mr-2 h-4 w-4" aria-hidden /> Copiar
                </Button>
              </div>
              <p className="mt-2 text-[13px] text-ink/55">Envie esse link para quem pode se interessar pela Figcodes.</p>
            </div>

            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["Indicados pagando", String(data.summary.paying)],
                ["Desconto atual", `${data.summary.discountPct}%`],
                ["Economia por mês", money(data.summary.discount)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-line bg-white p-5">
                  <dt className="text-[13px] text-ink/60">{label}</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink">Suas indicações</h2>
            {data.referrals.length === 0 ? (
              <p className="mt-3 text-ink/60">Ainda não há indicações. Compartilhe seu link para começar.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line rounded-lg border border-line bg-white">
                {data.referrals.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-4 px-4 py-3">
                    <span className="text-ink">{r.name}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        r.status === "pagou" ? "bg-signal/15 text-signal-dark" : "bg-ink/5 text-ink/60"
                      }`}
                    >
                      {STATUS_LABEL[r.status]}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-[13px] text-ink/50">
              O desconto passa a valer na cobrança seguinte à primeira mensalidade paga pelo indicado.
            </p>
          </>
        )}
      </div>
    </section>
  );
};

export default PartnerPage;
