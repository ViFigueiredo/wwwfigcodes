import MockApp from "./MockApp";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Filter,
  MessageSquare,
  Plus,
  Search,
  Send,
  ShieldOff,
  Smartphone,
  TrendingUp,
  Upload,
  XCircle,
  Zap,
} from "lucide-react";

const campaigns = [
  {
    name: "Black Friday — lista quente",
    status: "Em execução",
    tone: "bg-[#2FD39A]/15 text-[#2FD39A]",
    sent: 4812,
    total: 6700,
    created: "27/11 · 09:12",
    instances: "4 instâncias · round robin",
  },
  {
    name: "Reativação clientes 90 dias",
    status: "Concluída",
    tone: "bg-white/10 text-white/70",
    sent: 1240,
    total: 1240,
    created: "24/11 · 14:30",
    instances: "2 instâncias · random",
  },
  {
    name: "Aviso de manutenção — sábado",
    status: "Agendada",
    tone: "bg-[#7DA2FF]/15 text-[#9DB9FF]",
    sent: 0,
    total: 318,
    created: "28/11 · 11:05",
    instances: "1 instância · peso 100",
  },
  {
    name: "Boas-vindas — novos leads",
    status: "Rascunho",
    tone: "bg-white/10 text-white/50",
    sent: 0,
    total: 0,
    created: "29/11 · 08:44",
    instances: "sem instância",
  },
];

const metrics = [
  { label: "Enviadas", value: "4.812", tone: "text-[#9DB9FF]", icon: Send },
  { label: "Entregues", value: "4.790", tone: "text-[#2FD39A]", icon: CheckCircle2 },
  { label: "Lidas", value: "3.941", tone: "text-[#2FD39A]", icon: CheckCircle2 },
  { label: "Cliques", value: "916", tone: "text-[#C4B5FD]", icon: TrendingUp },
  { label: "Respostas", value: "487", tone: "text-[#C4B5FD]", icon: MessageSquare },
  { label: "Erros", value: "22", tone: "text-[#FF9B9B]", icon: XCircle },
];

const leads = [
  ["Maria Oliveira", "+55 81 90000-0101", "Importação CSV", "1", "Entregue"],
  ["Mercado Central", "+55 81 90000-0102", "WhatsApp", "1", "Lida"],
  ["Clínica Vida", "+55 81 90000-0103", "Importação CSV", "2", "Respondeu"],
  ["Studio Norte", "+55 81 90000-0104", "Site", "2", "Clique"],
  ["Padaria Real", "+55 81 90000-0105", "Importação CSV", "3", "Opt-out"],
  ["Academia Peso", "+55 81 90000-0106", "Indicação", "3", "Inválido"],
];

const CampaignsScreen = () => (
  <div className="bg-[#0B1729] p-3 text-[12px] text-white/80">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-[13px] font-semibold text-white">Campanhas</p>
        <p className="text-[10px] text-white/50">4 campanhas · 6.370 disparos no período</p>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="hidden items-center gap-1 rounded-lg border border-white/15 px-2 py-1 text-[10px] text-white/60 sm:flex">
          <Search className="h-2.5 w-2.5" /> Buscar
        </span>
        <span className="hidden items-center gap-1 rounded-lg border border-white/15 px-2 py-1 text-[10px] text-white/60 sm:flex">
          <Filter className="h-2.5 w-2.5" /> Filtros
        </span>
        <span className="flex items-center gap-1 rounded-lg bg-[#0A7D57] px-2 py-1 text-[10px] font-medium text-white">
          <Plus className="h-2.5 w-2.5" /> Nova campanha
        </span>
      </div>
    </div>

    <div className="mt-3 overflow-hidden rounded-lg border border-white/10">
      <table className="w-full text-left text-[11px]">
        <thead className="bg-white/[0.04] text-white/45">
          <tr>
            <th className="px-3 py-2 font-medium">Campanha</th>
            <th className="hidden px-3 py-2 font-medium sm:table-cell">Status</th>
            <th className="px-3 py-2 font-medium">Progresso</th>
            <th className="hidden px-3 py-2 font-medium md:table-cell">Criada em</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {campaigns.map((campaign) => {
            const percent = campaign.total ? Math.round((campaign.sent / campaign.total) * 100) : 0;
            return (
              <tr key={campaign.name}>
                <td className="px-3 py-2.5">
                  <p className="font-medium text-white">{campaign.name}</p>
                  <p className="text-[10px] text-white/35">{campaign.instances}</p>
                </td>
                <td className="hidden px-3 py-2.5 sm:table-cell">
                  <span className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${campaign.tone}`}>
                    {campaign.status}
                  </span>
                </td>
                <td className="px-3 py-2.5">
                  <p className="text-[10px] text-white/60">
                    {campaign.sent.toLocaleString("pt-BR")}
                    {campaign.total ? ` / ${campaign.total.toLocaleString("pt-BR")}` : ""}
                  </p>
                  <div className="mt-1 h-1 w-16 overflow-hidden rounded-full bg-white/10 sm:w-24">
                    <div
                      className={`h-full rounded-full ${percent === 100 ? "bg-white/50" : "bg-[#2FD39A]"}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </td>
                <td className="hidden px-3 py-2.5 text-[10px] text-white/50 md:table-cell">{campaign.created}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

    <div className="mt-3 hidden flex-wrap items-center gap-2 text-[10px] text-white/45 sm:flex">
      <span className="flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1">
        <Zap className="h-2.5 w-2.5 text-[#2FD39A]" /> Conexão oficial: sem delay
      </span>
      <span className="flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1">
        <Zap className="h-2.5 w-2.5 text-[#2FD39A]" /> Conexão externa: 90–240s por envio
      </span>
      <span className="flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1">
        <ShieldOff className="h-2.5 w-2.5 text-[#2FD39A]" /> opt-out respeitado na hora
      </span>
    </div>
  </div>
);

const AnalyticsScreen = () => (
  <div className="bg-[#0B1729] p-3 text-[12px] text-white/80">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-[13px] font-semibold text-white">Black Friday — lista quente</p>
        <p className="text-[10px] text-white/50">4 rodadas · 4 instâncias · iniciada 27/11</p>
      </div>
      <span className="rounded-full bg-[#2FD39A]/15 px-2 py-0.5 text-[9px] font-medium text-[#2FD39A]">
        Em execução 72%
      </span>
    </div>

    <div className="mt-3 grid grid-cols-3 gap-2 md:grid-cols-6">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-lg bg-white/[0.04] p-2 text-center">
          <metric.icon className={`mx-auto h-3.5 w-3.5 ${metric.tone}`} />
          <p className={`mt-1 text-sm font-semibold ${metric.tone}`}>{metric.value}</p>
          <p className="text-[9px] text-white/50">{metric.label}</p>
        </div>
      ))}
    </div>

    <div className="mt-3 grid gap-2 md:grid-cols-[1.1fr_1fr]">
      <div className="rounded-lg border border-white/10 p-2.5">
        <p className="text-[11px] font-medium text-white">Cliques por botão (916)</p>
        <div className="mt-2 space-y-1.5">
          {[
            ["Ver ofertas", 71],
            ["Falar no WhatsApp", 22],
            ["Sair da lista", 7],
          ].map(([label, percent]) => (
            <div key={label as string} className="flex items-center gap-2">
              <span className="w-24 shrink-0 truncate text-[10px] text-white/55">{label}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-[#7C5CFF]" style={{ width: `${percent}%` }} />
              </div>
              <span className="w-8 text-right text-[10px] text-white/45">{percent}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-white/10 p-2.5">
        <p className="text-[11px] font-medium text-white">Rodadas</p>
        <div className="mt-1.5 divide-y divide-white/5 text-[10px]">
          {[
            ["Rodada 1", "1.680", "1.672", "8"],
            ["Rodada 2", "1.640", "1.631", "9"],
            ["Rodada 3", "1.492", "1.487", "5"],
          ].map(([round, sent, delivered, failed]) => (
            <div key={round} className="flex items-center justify-between py-1">
              <span className="text-white/55">{round}</span>
              <span className="text-white/70">{sent}</span>
              <span className="text-[#2FD39A]">{delivered}</span>
              <span className="text-[#FF9B9B]">{failed}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 flex items-center gap-1 text-[9px] text-white/35">
          <ArrowUpRight className="h-2.5 w-2.5" /> entregues / falhas reportados pela própria conexão
        </p>
      </div>
    </div>
  </div>
);

const LeadsScreen = () => (
  <div className="bg-[#0B1729] p-3 text-[12px] text-white/80">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-[13px] font-semibold text-white">Contatos da campanha</p>
        <p className="text-[10px] text-white/50">6.700 importados · 37 opt-out · 12 inválidos</p>
      </div>
      <span className="rounded-lg border border-white/15 px-2 py-1 text-[10px] text-white/55">
        Exportar CSV
      </span>
    </div>

    <div className="mt-3 overflow-hidden rounded-lg border border-white/10">
      <table className="w-full text-left text-[11px]">
        <thead className="bg-white/[0.04] text-white/45">
          <tr>
            <th className="px-3 py-2 font-medium">Contato</th>
            <th className="hidden px-3 py-2 font-medium sm:table-cell">Origem</th>
            <th className="hidden px-3 py-2 font-medium md:table-cell">Rodada</th>
            <th className="px-3 py-2 font-medium">Situação</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {leads.map(([name, phone, source, round, status]) => (
            <tr key={phone}>
              <td className="px-3 py-2">
                <p className="font-medium text-white">{name}</p>
                <p className="text-[10px] text-white/35">{phone}</p>
              </td>
              <td className="hidden px-3 py-2 text-[10px] text-white/45 sm:table-cell">{source}</td>
              <td className="hidden px-3 py-2 text-[10px] text-white/45 md:table-cell">{round}</td>
              <td className="px-3 py-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${
                    status === "Opt-out"
                      ? "bg-[#FF9B9B]/15 text-[#FF9B9B]"
                      : status === "Inválido"
                        ? "bg-white/10 text-white/45"
                        : "bg-[#2FD39A]/15 text-[#2FD39A]"
                  }`}
                >
                  {status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-white/45">
      <span className="flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1">
        <ShieldOff className="h-2.5 w-2.5" /> 37 pediram para sair — bloqueados em todas as campanhas
      </span>
      <span className="flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1">
        <XCircle className="h-2.5 w-2.5" /> 12 números sem WhatsApp
      </span>
    </div>
  </div>
);

const InstancesScreen = () => {
  const instances = [
    ["Número comercial", "Conexão oficial", "Conectada", "0s", "1.480 / 2.000"],
    ["Número suporte", "Conexão externa", "Conectada", "90–240s", "612 / 1.000"],
    ["Número promoções", "Conexão externa", "Aquecendo", "120–300s", "84 / 200"],
    ["Número reserva", "Conexão externa", "Desconectada", "—", "0 / —"],
  ];

  return (
    <div className="bg-[#0B1729] p-3 text-[12px] text-white/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[13px] font-semibold text-white">Instâncias conectadas</p>
          <p className="text-[10px] text-white/50">4 números · 2 conectados · rotação ativa</p>
        </div>
        <span className="flex items-center gap-1 rounded-lg bg-[#0A7D57] px-2 py-1 text-[10px] font-medium text-white">
          <Plus className="h-2.5 w-2.5" /> Conectar número
        </span>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {instances.map(([name, provider, status, delay, quota]) => (
          <div key={name} className="rounded-lg border border-white/10 p-2.5">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 font-medium text-white">
                <Smartphone className="h-3 w-3 text-white/50" /> {name}
              </p>
              <span
                className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${
                  status === "Conectada"
                    ? "bg-[#2FD39A]/15 text-[#2FD39A]"
                    : status === "Aquecendo"
                      ? "bg-[#FDE68A]/15 text-[#FDE68A]"
                      : "bg-white/10 text-white/45"
                }`}
              >
                {status}
              </span>
            </div>
            <p className="mt-1 text-[10px] text-white/50">{provider} · delay {delay}</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#2FD39A]"
                  style={{ width: `${Math.min(100, (Number(quota.split(" / ")[0].replace(".", "")) / Number(quota.split(" / ")[1].replace(".", "") || 1)) * 100)}%` }}
                />
              </div>
              <span className="text-[9px] text-white/50">{quota}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 flex items-center gap-1.5 rounded-lg border border-white/10 p-2 text-[10px] text-white/45">
        <Clock className="h-2.5 w-2.5 shrink-0" /> Número novo entra em aquecimento: limite baixo por
        7 dias antes de receber campanha grande.
      </p>
    </div>
  );
};

const TemplatesScreen = () => (
  <div className="bg-[#0B1729] p-3 text-[12px] text-white/80">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-[13px] font-semibold text-white">Modelos de mensagem</p>
        <p className="text-[10px] text-white/50">8 modelos · 6 aprovados · 2 em análise</p>
      </div>
      <span className="flex items-center gap-1 rounded-lg bg-[#0A7D57] px-2 py-1 text-[10px] font-medium text-white">
        <Plus className="h-2.5 w-2.5" /> Novo modelo
      </span>
    </div>

    <div className="mt-3 space-y-2">
      {[
        ["promo_black_friday", "Marketing", "Aprovado", "Oi {{1}}, a Black Friday da {{2}} começou: {{3}}% off até domingo. Quer ver as ofertas?"],
        ["aviso_manutencao", "Utilidade", "Aprovado", "Oi {{1}}, no sábado das 22h às 23h o sistema fica fora do ar para manutenção."],
        ["reativacao_90d", "Marketing", "Aprovado", "{{1}}, faz tempo que você não fala com a gente. Separei uma condição especial."],
        ["boas_vindas", "Utilidade", "Em análise", "Oi {{1}}, seu cadastro na {{2}} está pronto. Qualquer dúvida, responda aqui."],
      ].map(([name, category, status, body]) => (
        <div key={name} className="rounded-lg border border-white/10 p-2.5">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] text-white">{name}</p>
            <div className="flex items-center gap-1.5">
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-white/55">{category}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${
                  status === "Aprovado" ? "bg-[#2FD39A]/15 text-[#2FD39A]" : "bg-[#FDE68A]/15 text-[#FDE68A]"
                }`}
              >
                {status}
              </span>
            </div>
          </div>
          <p className="mt-1.5 text-[10px] leading-snug text-white/50">{body}</p>
          <div className="mt-1.5 flex items-center gap-1.5 text-[9px] text-white/35">
            <span className="rounded border border-white/10 px-1.5 py-0.5">Botão: Ver ofertas</span>
            <span className="rounded border border-white/10 px-1.5 py-0.5">Botão: Sair da lista</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ImportScreen = () => (
  <div className="bg-[#0B1729] p-3 text-[12px] text-white/80">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-[13px] font-semibold text-white">Importar lista</p>
        <p className="text-[10px] text-white/50">CSV ou XLSX · até 50.000 linhas por arquivo</p>
      </div>
      <span className="flex items-center gap-1 rounded-lg bg-[#0A7D57] px-2 py-1 text-[10px] font-medium text-white">
        <Upload className="h-2.5 w-2.5" /> Enviar arquivo
      </span>
    </div>

    <div className="mt-3 rounded-lg border border-dashed border-white/15 p-3 text-center">
      <Upload className="mx-auto h-4 w-4 text-white/30" />
      <p className="mt-1 text-[11px] text-white/60">lista-clientes-novembro.csv</p>
      <p className="text-[10px] text-white/35">1,4 MB · 6.700 linhas detectadas</p>
    </div>

    <div className="mt-3 grid gap-2 sm:grid-cols-2">
      <div className="rounded-lg border border-white/10 p-2.5">
        <p className="text-[11px] font-medium text-white">Mapeamento de colunas</p>
        <div className="mt-1.5 space-y-1 text-[10px]">
          {[
            ["coluna A", "nome"],
            ["coluna B", "telefone (E.164)"],
            ["coluna C", "empresa"],
            ["coluna D", "etiqueta"],
          ].map(([column, field]) => (
            <div key={column} className="flex items-center justify-between">
              <span className="text-white/45">{column}</span>
              <span className="text-white/75">{field}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-white/10 p-2.5">
        <p className="text-[11px] font-medium text-white">Validação antes de enviar</p>
        <div className="mt-1.5 space-y-1 text-[10px]">
          {[
            ["Válidos", "6.616", "text-[#2FD39A]"],
            ["Já estavam em opt-out", "37", "text-[#FF9B9B]"],
            ["Duplicados na lista", "35", "text-white/45"],
            ["Número inválido", "12", "text-white/45"],
          ].map(([label, count, tone]) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-white/45">{label}</span>
              <span className={tone}>{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <p className="mt-3 flex items-center gap-1.5 rounded-lg border border-white/10 p-2 text-[10px] text-white/45">
      <ShieldOff className="h-2.5 w-2.5 shrink-0" /> Linha em opt-out nunca entra na campanha, mesmo que
      apareça no arquivo de novo.
    </p>
  </div>
);

const screens = [
  { id: "campanhas", label: "Campanhas", hint: "status, progresso e rotação de instâncias", render: () => <CampaignsScreen /> },
  { id: "resultado", label: "Resultado do disparo", hint: "entregas, leituras, cliques e falhas por rodada", render: () => <AnalyticsScreen /> },
  { id: "contatos", label: "Contatos e opt-out", hint: "lista da campanha, origem e supressão", render: () => <LeadsScreen /> },
  { id: "instancias", label: "Instâncias", hint: "números conectados, delay e limite diário", render: () => <InstancesScreen /> },
  { id: "modelos", label: "Modelos de mensagem", hint: "templates aprovados com variáveis e botões", render: () => <TemplatesScreen /> },
  { id: "importacao", label: "Importar lista", hint: "mapeamento de colunas e validação da base", render: () => <ImportScreen /> },
];

const WhatsUpLeadsScreens = () => (
  <MockApp screens={screens} title="WhatsUpLeads" subtitle="campanhas · instâncias · modelos · importação" />
);

export default WhatsUpLeadsScreens;
