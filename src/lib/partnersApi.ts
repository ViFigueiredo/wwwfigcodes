/** Cliente da API do programa de indicação (painel do parceiro e admin). */

export class AuthError extends Error {}

async function request<T>(path: string, token: string, body?: unknown): Promise<T> {
  const response = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      authorization: `Bearer ${token}`,
      accept: "application/json",
      ...(body === undefined ? {} : { "content-type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status === 401) throw new AuthError("Acesso negado");
  if (response.status === 429) throw new Error("Muitas tentativas. Aguarde alguns minutos.");
  if (response.status === 409) throw new Error("Já existe um registro com esses dados.");
  if (!response.ok) throw new Error("Não foi possível concluir agora. Tente novamente.");
  return (await response.json()) as T;
}

export type Status = "contato" | "fechou" | "pagou" | "descartado";
export const STATUS_LABEL: Record<Status, string> = {
  contato: "Em contato",
  fechou: "Fechou",
  pagou: "Pagou",
  descartado: "Descartado",
};

export interface PartnerView {
  partner: { name: string; code: string; plan: number };
  rules: { discountPct: number; capPct: number };
  summary: { paying: number; discountPct: number; discount: number; total: number };
  referrals: { id: number; name: string; status: Status; createdAt: string }[];
}

export const fetchPartner = (token: string) => request<PartnerView>("/api/partner/me", token);

export interface AdminPartner {
  id: number;
  name: string;
  code: string;
  plan: number;
  active: boolean;
  paying: number;
  discount: number;
}
export interface AdminReferral {
  id: number;
  partner: string;
  code: string;
  name: string;
  status: Status;
  monthly: number;
  source: "manual" | "site";
  createdAt: string;
}
export interface Settings {
  discountPct: number;
  capPct: number;
}

export const admin = {
  partners: (t: string) => request<{ partners: AdminPartner[] }>("/api/admin/partners", t),
  referrals: (t: string) => request<{ referrals: AdminReferral[] }>("/api/admin/referrals", t),
  settings: (t: string) => request<{ settings: Settings }>("/api/admin/settings", t),
  saveSettings: (t: string, s: Settings) => request<unknown>("/api/admin/settings", t, s),
  createPartner: (t: string, input: { name: string; planCents: number }) =>
    request<{ code: string; token: string }>("/api/admin/partners", t, input),
  updatePartner: (t: string, input: { id: number; planCents?: number; active?: boolean }) =>
    request<unknown>("/api/admin/partners/update", t, input),
  rotate: (t: string, id: number) => request<{ token: string }>("/api/admin/partners/rotate", t, { id }),
  addReferral: (t: string, input: { code: string; referredName: string; status?: Status; monthlyCents?: number }) =>
    request<unknown>("/api/admin/referrals", t, input),
  updateReferral: (t: string, input: { id: number; status?: Status; monthlyCents?: number }) =>
    request<unknown>("/api/admin/referrals/update", t, input),
};

export const partnerLink = (code: string) => `https://www.figcodes.tech/?ref=${code}`;
export const panelLink = (token: string) => `https://www.figcodes.tech/parceiro#t=${token}`;
export const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
