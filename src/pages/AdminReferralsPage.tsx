import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNoIndex } from "@/hooks/use-noindex";
import {
  AuthError,
  STATUS_LABEL,
  admin,
  money,
  panelLink,
  partnerLink,
  type AdminPartner,
  type AdminReferral,
  type Settings,
  type Status,
} from "@/lib/partnersApi";
import { showError, showSuccess } from "@/utils/toast";

const KEY = "figcodes_admin_token";
const STATUSES = Object.keys(STATUS_LABEL) as Status[];
const toCents = (value: string) => Math.round(Number(value.replace(",", ".")) * 100);
const th = "px-3 py-2 text-left text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/55";
const td = "px-3 py-2 text-[14px] text-ink";

const AdminReferralsPage = () => {
  useNoIndex("Admin · indicações");
  const [token, setToken] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [input, setInput] = useState("");
  const [partners, setPartners] = useState<AdminPartner[]>([]);
  const [referrals, setReferrals] = useState<AdminReferral[]>([]);
  const [settings, setSettings] = useState<Settings>({ discountPct: 10, capPct: 50 });
  const [revealed, setRevealed] = useState<{ name: string; token: string } | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    setToken("");
    setLoggedIn(false);
  }, []);

  const load = useCallback(
    async (t: string) => {
      try {
        const [p, r, s] = await Promise.all([admin.partners(t), admin.referrals(t), admin.settings(t)]);
        setPartners(p.partners);
        setReferrals(r.referrals);
        setSettings(s.settings);
        setLoggedIn(true);
      } catch (error) {
        if (error instanceof AuthError) {
          logout();
          showError("Token inválido.");
        } else showError(error instanceof Error ? error.message : "Erro ao carregar.");
      }
    },
    [logout],
  );

  useEffect(() => {
    if (token) void load(token);
  }, [token, load]);

  const run = async (action: () => Promise<unknown>, ok?: string) => {
    try {
      await action();
      if (ok) showSuccess(ok);
      await load(token);
    } catch (error) {
      showError(error instanceof Error ? error.message : "Erro.");
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showSuccess("Copiado.");
    } catch {
      showError("Não foi possível copiar.");
    }
  };

  if (!loggedIn) {
    return (
      <section className="min-h-[70vh] bg-paper pb-20 pt-28">
        <form
          className="wrap max-w-md"
          onSubmit={(e) => {
            e.preventDefault();
            try {
              sessionStorage.setItem(KEY, input.trim());
            } catch {
              /* ignore */
            }
            setToken(input.trim());
          }}
        >
          <h1 className="font-display text-2xl font-bold text-ink">Admin · indicações</h1>
          <label htmlFor="admin-token" className="mt-5 block text-[13px] font-semibold text-ink/60">Token de admin</label>
          <Input id="admin-token" type="password" autoComplete="off" value={input} onChange={(e) => setInput(e.target.value)} className="mt-1 h-11" />
          <Button type="submit" className="mt-4 w-full">Entrar</Button>
        </form>
      </section>
    );
  }

  return (
    <section className="bg-paper pb-20 pt-28">
      <div className="wrap space-y-10">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-2xl font-bold text-ink">Admin · indicações</h1>
          <Button variant="outline" onClick={logout}>Sair</Button>
        </div>

        {revealed && (
          <div className="rounded-lg border border-signal bg-white p-5" role="status">
            <p className="font-semibold text-ink">Link do painel de {revealed.name}</p>
            <p className="mt-1 text-[13px] text-ink/60">Aparece só agora e não fica salvo em claro. Copie e envie ao cliente.</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input readOnly aria-label="Link do painel" value={panelLink(revealed.token)} onFocus={(e) => e.currentTarget.select()} className="h-11 flex-1 rounded border border-line bg-paper px-3 text-[14px]" />
              <Button onClick={() => void copy(panelLink(revealed.token))}>Copiar</Button>
              <Button variant="outline" onClick={() => setRevealed(null)}>Fechar</Button>
            </div>
          </div>
        )}

        <div>
          <h2 className="font-display text-xl font-semibold text-ink">Regras do desconto</h2>
          <form
            className="mt-3 flex flex-wrap items-end gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              void run(() => admin.saveSettings(token, settings), "Regras salvas.");
            }}
          >
            <label className="text-[13px] text-ink/60">% por indicado pagando
              <Input type="number" min={0} max={100} value={settings.discountPct} onChange={(e) => setSettings({ ...settings, discountPct: Number(e.target.value) })} className="mt-1 h-10 w-36" />
            </label>
            <label className="text-[13px] text-ink/60">Teto (% do plano)
              <Input type="number" min={0} max={100} value={settings.capPct} onChange={(e) => setSettings({ ...settings, capPct: Number(e.target.value) })} className="mt-1 h-10 w-36" />
            </label>
            <Button type="submit">Salvar</Button>
          </form>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-ink">Clientes (parceiros)</h2>
          <div className="mt-3 overflow-x-auto rounded-lg border border-line bg-white">
            <table className="w-full">
              <thead><tr><th className={th}>Cliente</th><th className={th}>Código</th><th className={th}>Plano</th><th className={th}>Pagando</th><th className={th}>Desconto</th><th className={th}>Ações</th></tr></thead>
              <tbody className="divide-y divide-line">
                {partners.map((p) => (
                  <tr key={p.id} className={p.active ? "" : "opacity-50"}>
                    <td className={td}>{p.name}</td>
                    <td className={td}><button className="underline" onClick={() => void copy(partnerLink(p.code))} title="Copiar link de indicação">{p.code}</button></td>
                    <td className={td}>{money(p.plan)}</td>
                    <td className={td}>{p.paying}</td>
                    <td className={td}>{money(p.discount)}</td>
                    <td className={`${td} space-x-3`}>
                      <button className="text-signal underline" onClick={() => void run(async () => { const r = await admin.rotate(token, p.id); setRevealed({ name: p.name, token: r.token }); })}>Novo link do painel</button>
                      <button className="text-ink/60 underline" onClick={() => void run(() => admin.updatePartner(token, { id: p.id, active: !p.active }))}>{p.active ? "Desativar" : "Ativar"}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <form
            className="mt-3 flex flex-wrap items-end gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              void run(async () => {
                const r = await admin.createPartner(token, { name: String(data.get("name")), planCents: toCents(String(data.get("plan"))) });
                setRevealed({ name: String(data.get("name")), token: r.token });
                form.reset();
              }, "Cliente criado.");
            }}
          >
            <label className="text-[13px] text-ink/60">Nome<Input name="name" required minLength={2} className="mt-1 h-10 w-56" /></label>
            <label className="text-[13px] text-ink/60">Plano (R$/mês)<Input name="plan" required inputMode="decimal" className="mt-1 h-10 w-36" /></label>
            <Button type="submit">Adicionar cliente</Button>
          </form>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-ink">Indicações</h2>
          <div className="mt-3 overflow-x-auto rounded-lg border border-line bg-white">
            <table className="w-full">
              <thead><tr><th className={th}>Indicado</th><th className={th}>Indicado por</th><th className={th}>Origem</th><th className={th}>Valor mensal</th><th className={th}>Status</th></tr></thead>
              <tbody className="divide-y divide-line">
                {referrals.length === 0 && (<tr><td className={td} colSpan={5}>Nenhuma indicação ainda.</td></tr>)}
                {referrals.map((r) => (
                  <tr key={r.id}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.partner}</td>
                    <td className={td}>{r.source === "site" ? "Site (automático)" : "Manual"}</td>
                    <td className={td}>
                      <Input
                        key={`${r.id}-${r.monthly}`}
                        aria-label={`Valor mensal de ${r.name}`}
                        defaultValue={r.monthly ? String(r.monthly) : ""}
                        inputMode="decimal"
                        className="h-9 w-28"
                        onBlur={(e) => {
                          const cents = toCents(e.target.value || "0");
                          if (Number.isFinite(cents) && cents !== Math.round(r.monthly * 100)) void run(() => admin.updateReferral(token, { id: r.id, monthlyCents: cents }));
                        }}
                      />
                    </td>
                    <td className={td}>
                      <select
                        aria-label={`Status de ${r.name}`}
                        value={r.status}
                        onChange={(e) => void run(() => admin.updateReferral(token, { id: r.id, status: e.target.value as Status }))}
                        className="h-9 rounded border border-line bg-white px-2"
                      >
                        {STATUSES.map((s) => (<option key={s} value={s}>{STATUS_LABEL[s]}</option>))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <form
            className="mt-3 flex flex-wrap items-end gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              void run(async () => {
                await admin.addReferral(token, { code: String(data.get("code")), referredName: String(data.get("name")) });
                form.reset();
              }, "Indicação registrada.");
            }}
          >
            <label className="text-[13px] text-ink/60">Indicado por
              <select name="code" required className="mt-1 block h-10 rounded border border-line bg-white px-2">
                {partners.filter((p) => p.active).map((p) => (<option key={p.id} value={p.code}>{p.name}</option>))}
              </select>
            </label>
            <label className="text-[13px] text-ink/60">Empresa indicada<Input name="name" required minLength={2} className="mt-1 h-10 w-56" /></label>
            <Button type="submit">Registrar indicação</Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AdminReferralsPage;
