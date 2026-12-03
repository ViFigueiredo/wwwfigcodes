import type { ReactNode } from "react";
import MockApp from "./MockApp";
import {
  BarChart3,
  Bookmark,
  Bot,
  Building2,
  Check,
  CheckCheck,
  Clock,
  Inbox,
  Mail,
  MessageSquare,
  Paperclip,
  Phone,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Smile,
  Tag,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

const Blue = "text-[#2563EB]";

/* ---------- dados de exemplo (fictícios) ---------- */

const conversations = [
  { name: "Maria Oliveira", preview: "Consigo falar com alguém agora?", time: "21:04", unread: 2, tags: ["interesse", "WhatsApp"], active: true },
  { name: "Mercado Central", preview: "Mensagem de áudio · 0:19", time: "20:58", unread: 0, tags: ["cliente"], active: false },
  { name: "Clínica Vida", preview: "Vocês atendem hoje à tarde?", time: "20:41", unread: 1, tags: ["negociação"], active: false },
  { name: "Studio Norte", preview: "Fechado, mando o comprovante.", time: "19:12", unread: 0, tags: ["cliente", "pós-venda"], active: false },
  { name: "Pet Center", preview: "Repete o link do boleto?", time: "18:47", unread: 0, tags: ["financeiro"], active: false },
];

const threads = [
  { from: "client" as const, text: "Boa noite! Como funciona o atendimento de vocês?", time: "20:57" },
  {
    from: "agent" as const,
    text: "Boa noite, Maria! A gente configura o WhatsApp da sua loja para responder na hora, 24h. Depois um atendente assume a conversa. Quer ver com o seu número?",
    time: "20:58",
  },
  { from: "client" as const, text: "Quero sim", time: "21:01" },
  { from: "agent" as const, text: "Perfeito. Me confirma o nome da loja e o melhor horário que eu ligo hoje ainda.", time: "21:02" },
  { from: "client" as const, text: "Consigo falar com alguém agora? Estou trabalhando", time: "21:04" },
];

const contacts = [
  { name: "Maria Oliveira", phone: "+55 81 90000-0101", company: "Loja Exemplo", tags: ["interesse"], owner: "Ana" },
  { name: "Mercado Central", phone: "+55 81 90000-0102", company: "Mercado Central Ltda", tags: ["cliente"], owner: "Bruno" },
  { name: "Clínica Vida", phone: "+55 81 90000-0103", company: "Clínica Vida", tags: ["negociação"], owner: "Ana" },
  { name: "Studio Norte", phone: "+55 81 90000-0104", company: "Studio Norte", tags: ["cliente", "pós-venda"], owner: "Carla" },
  { name: "Pet Center", phone: "+55 81 90000-0105", company: "Pet Center", tags: ["financeiro"], owner: "Diego" },
  { name: "Padaria Real", phone: "+55 81 90000-0106", company: "Padaria Real", tags: ["interesse"], owner: "—" },
  { name: "Ótica Visão", phone: "+55 81 90000-0107", company: "Ótica Visão", tags: ["negociação"], owner: "Bruno" },
  { name: "Academia Peso", phone: "+55 81 90000-0108", company: "Academia Peso", tags: ["cliente"], owner: "Carla" },
];

/* ---------- peças reutilizáveis ---------- */

const PanelHead = ({ title, hint, action }: { title: string; hint: string; action?: string }) => (
  <div className="flex items-center justify-between border-b border-[#E4E7EC] px-3 py-2">
    <div>
      <p className="text-[13px] font-semibold text-ink">{title}</p>
      <p className="text-[10px] text-ink/45">{hint}</p>
    </div>
    {action && (
      <span className="flex items-center gap-1 rounded bg-[#2563EB] px-2 py-1 text-[10px] font-medium text-white">
        <Plus className="h-2.5 w-2.5" /> {action}
      </span>
    )}
  </div>
);

const Th = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <th className={`px-3 py-1.5 font-medium ${className}`}>{children}</th>
);

/* ---------- 1. caixa de entrada ---------- */

const InboxScreen = () => (
  <div className="grid h-[470px] bg-white text-[12px] md:grid-cols-[212px_1fr] lg:grid-cols-[48px_224px_1fr_188px]">
    <div className="hidden flex-col items-center gap-3 border-r border-[#E4E7EC] bg-[#F7F8FA] py-3 lg:flex">
      <span className="grid h-6 w-6 place-items-center rounded bg-[#2563EB] text-[10px] font-bold text-white">F</span>
      {[Inbox, Users, Tag, BarChart3, Bookmark].map((Icon, index) => (
        <Icon key={index} className={`h-4 w-4 ${index === 1 ? Blue : "text-ink/35"}`} />
      ))}
    </div>

    <div className="hidden min-h-0 flex-col border-r border-[#E4E7EC] md:flex">
      <div className="border-b border-[#E4E7EC] p-2.5">
        <div className="flex items-center gap-1.5 rounded border border-[#E4E7EC] px-2 py-1.5 text-[11px] text-ink/45">
          <Search className="h-3 w-3" /> Pesquisar pessoas, conversas…
        </div>
        <div className="mt-2 flex gap-3 text-[11px]">
          <span className="text-ink/45">Minhas 0</span>
          <span className={`${Blue} border-b-2 border-[#2563EB] pb-0.5 font-semibold`}>Não atribuídas 264</span>
          <span className="text-ink/45">Todos 264</span>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">
        {conversations.map((conversation) => (
          <div
            key={conversation.name}
            className={`border-b border-[#F0F2F5] px-2.5 py-2 ${
              conversation.active ? "bg-[#EFF4FF] shadow-[inset_2px_0_0_#2563EB]" : ""
            }`}
          >
            <div className="flex items-start gap-2">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#2563EB]/10 text-[10px] font-semibold text-[#2563EB]">
                {conversation.name.slice(0, 2)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-1">
                  <p className="truncate font-semibold text-ink/85">{conversation.name}</p>
                  <span className="shrink-0 text-[10px] text-ink/35">{conversation.time}</span>
                </div>
                <p className="mt-0.5 truncate text-[11px] text-ink/50">{conversation.preview}</p>
                <div className="mt-1 flex items-center gap-1">
                  {conversation.tags.map((tag) => (
                    <span key={tag} className="rounded-sm bg-[#F0F2F5] px-1 py-px text-[9px] text-ink/55">
                      {tag}
                    </span>
                  ))}
                  {conversation.unread > 0 && (
                    <span className="ml-auto grid h-4 min-w-4 place-items-center rounded-full bg-[#2563EB] px-1 text-[9px] font-bold text-white">
                      {conversation.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="flex min-h-0 flex-col">
      <div className="flex items-center justify-between border-b border-[#E4E7EC] px-3 py-2">
        <div>
          <p className="font-semibold text-ink">Maria Oliveira</p>
          <p className="text-[10px] text-ink/45">
            <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#0A7D57]" />
            Aberta · WhatsApp · não atribuída
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded border border-[#E4E7EC] px-2 py-1 text-[10px] text-ink/55">Atribuir</span>
          <span className="rounded bg-[#2563EB] px-2 py-1 text-[10px] font-medium text-white">Resolver</span>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-2 overflow-hidden bg-[#F7F8FA] p-3">
        {threads.map((message, index) => (
          <div key={index} className={`flex ${message.from === "agent" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[78%] rounded-lg px-2.5 py-1.5 ${
                message.from === "agent" ? "bg-[#DCE9FF] text-ink/85" : "border border-[#E4E7EC] bg-white text-ink/80"
              }`}
            >
              <p className="text-[11px] leading-relaxed">{message.text}</p>
              <p className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-ink/35">
                {message.time}
                {message.from === "agent" && <CheckCheck className="h-2.5 w-2.5 text-[#2563EB]" />}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-[#E4E7EC] p-2.5">
        <div className="rounded border border-[#E4E7EC] px-2 py-1.5 text-[11px] text-ink/35">
          Shift + enter para nova linha. Digite "/" para uma Resposta Pronta.
        </div>
        <div className="mt-1.5 flex items-center justify-between text-ink/35">
          <div className="flex gap-2">
            <Paperclip className="h-3.5 w-3.5" />
            <Smile className="h-3.5 w-3.5" />
            <Bookmark className="h-3.5 w-3.5" />
          </div>
          <span className="flex items-center gap-1 rounded bg-[#2563EB] px-2 py-1 text-[10px] font-medium text-white">
            Enviar <Send className="h-2.5 w-2.5" />
          </span>
        </div>
      </div>
    </div>

    <div className="hidden flex-col overflow-hidden border-l border-[#E4E7EC] bg-white lg:flex">
      <div className="border-b border-[#E4E7EC] p-3 text-center">
        <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#2563EB] text-[11px] font-semibold text-white">
          MO
        </span>
        <p className="mt-1.5 text-[12px] font-semibold text-ink">Maria Oliveira</p>
        <p className="text-[10px] text-ink/45">+55 81 90000-0101</p>
      </div>
      <div className="space-y-2.5 p-2.5">
        {[
          ["Informação da conversa", "Aberta · 21:04"],
          ["Atributos do contato", "Origem: anúncio · Loja: Loja Exemplo"],
          ["Etiquetas", "interesse · WhatsApp"],
          ["Notas do contato", "Prefere contato após 18h."],
          ["Conversas anteriores", "2 resolvidas"],
        ].map(([title, value]) => (
          <div key={title} className="rounded border border-[#E4E7EC] p-2">
            <p className="text-[10px] font-semibold text-ink/70">{title}</p>
            <p className="mt-0.5 text-[10px] leading-snug text-ink/45">{value}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ---------- 2. chat interno ---------- */

const InternalChatScreen = () => (
  <div className="grid h-[470px] bg-white text-[12px] md:grid-cols-[190px_1fr]">
    <div className="hidden flex-col border-r border-[#E4E7EC] md:flex">
      <PanelHead title="Chat interno" hint="conversas da equipe" />
      <div className="px-2.5 py-2">
        <div className="flex items-center gap-1.5 rounded border border-[#E4E7EC] px-2 py-1.5 text-[11px] text-ink/45">
          <Search className="h-3 w-3" /> Buscar conversa
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden text-[11px]">
        {[
          { name: "Time Suporte", preview: "Bruno: assumo essa", time: "21:06", unread: 2, active: true },
          { name: "Ana Paula", preview: "Cliente pediu retorno amanhã", time: "20:40", unread: 0 },
          { name: "Time Comercial", preview: "Carla: fechei o plano", time: "19:55", unread: 1 },
          { name: "Diego Rocha", preview: "Está no meu painel, obrigado", time: "18:12", unread: 0 },
        ].map((chat) => (
          <div key={chat.name} className={`border-b border-[#F0F2F5] px-3 py-2 ${chat.active ? "bg-[#EFF4FF]" : ""}`}>
            <div className="flex items-baseline justify-between gap-1">
              <p className="truncate font-semibold text-ink/85">{chat.name}</p>
              <span className="shrink-0 text-[9px] text-ink/35">{chat.time}</span>
            </div>
            <div className="mt-0.5 flex items-center gap-1">
              <p className="truncate text-[10px] text-ink/50">{chat.preview}</p>
              {chat.unread > 0 && (
                <span className="ml-auto grid h-3.5 min-w-3.5 place-items-center rounded-full bg-[#2563EB] px-1 text-[8px] font-bold text-white">
                  {chat.unread}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="flex min-h-0 flex-col">
      <div className="flex items-center justify-between border-b border-[#E4E7EC] px-3 py-2">
        <div>
          <p className="font-semibold text-ink">Time Suporte</p>
          <p className="text-[10px] text-ink/45">4 participantes · conversa interna, o cliente não vê</p>
        </div>
        <span className="rounded border border-[#E4E7EC] px-2 py-1 text-[10px] text-ink/55">Convidar</span>
      </div>

      <div className="min-h-0 flex-1 space-y-2 bg-[#F7F8FA] p-3">
        {[
          { who: "Ana", text: "Cliente da Loja Exemplo pediu proposta para 2 unidades.", time: "21:05", mine: false },
          { who: "Bruno", text: "Assumo essa, estou com a tabela de preço aberta.", time: "21:06", mine: false },
          { who: "Você", text: "Fechado. Deixei a nota na conversa do contato.", time: "21:07", mine: true },
        ].map((message, index) => (
          <div key={index} className={`flex ${message.mine ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[76%] rounded-lg px-2.5 py-1.5 ${
                message.mine ? "bg-[#DCE9FF] text-ink/85" : "border border-[#E4E7EC] bg-white text-ink/80"
              }`}
            >
              {!message.mine && <p className="text-[9px] font-semibold text-[#2563EB]">{message.who}</p>}
              <p className="text-[11px] leading-relaxed">{message.text}</p>
              <p className="mt-0.5 text-right text-[9px] text-ink/35">{message.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-[#E4E7EC] p-2.5">
        <div className="flex items-center gap-2 rounded border border-[#E4E7EC] px-2 py-1.5 text-[11px] text-ink/35">
          Mensagem para o time…
          <span className="ml-auto flex items-center gap-1 rounded bg-[#2563EB] px-2 py-0.5 text-[10px] font-medium text-white">
            Enviar <Send className="h-2.5 w-2.5" />
          </span>
        </div>
      </div>
    </div>
  </div>
);

/* ---------- 3. contatos ---------- */

const ContactScreen = () => (
  <div className="grid h-[470px] bg-white text-[12px] md:grid-cols-[1fr_300px]">
    <div className="flex min-h-0 flex-col border-r border-[#E4E7EC]">
      <PanelHead title="Contatos" hint="1.284 registros · 264 sem responsável" action="Contato" />
      <div className="flex items-center gap-2 border-b border-[#E4E7EC] px-3 py-1.5 text-[10px] text-ink/50">
        <span className="rounded bg-[#EFF4FF] px-1.5 py-0.5 font-medium text-[#2563EB]">Todos</span>
        <span>Sem responsável</span>
        <span>Com etiqueta</span>
        <span>Opt-out</span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">
        {contacts.map((contact) => (
          <div key={contact.name} className="flex items-center gap-2 border-b border-[#F0F2F5] px-3 py-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#F0F2F5] text-[9px] font-semibold text-ink/60">
              {contact.name.slice(0, 2)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-ink/85">{contact.name}</p>
              <p className="truncate text-[10px] text-ink/45">
                {contact.phone} · {contact.company}
              </p>
            </div>
            <div className="hidden items-center gap-1 sm:flex">
              {contact.tags.map((tag) => (
                <span key={tag} className="rounded-sm bg-[#F0F2F5] px-1 py-px text-[9px] text-ink/55">
                  {tag}
                </span>
              ))}
            </div>
            <span className="w-12 shrink-0 text-right text-[10px] text-ink/45">{contact.owner}</span>
          </div>
        ))}
      </div>
    </div>

    <div className="hidden min-h-0 flex-col overflow-hidden md:flex">
      <div className="border-b border-[#E4E7EC] px-3 py-2">
        <p className="text-[11px] font-semibold text-ink/70">Maria Oliveira</p>
        <p className="text-[10px] text-ink/40">Contato criado em 12/03 · 3 conversas</p>
      </div>
      <div className="space-y-2 overflow-hidden p-2.5">
        {[
          { icon: Phone, label: "Telefone", value: "+55 81 90000-0101" },
          { icon: Mail, label: "E-mail", value: "contato@exemplo.com.br" },
          { icon: Building2, label: "Empresa", value: "Loja Exemplo" },
          { icon: Users, label: "Responsável", value: "Ana Paula" },
          { icon: Clock, label: "Última conversa", value: "hoje, 21:04" },
        ].map((row) => (
          <div key={row.label} className="flex items-start gap-2">
            <row.icon className="mt-0.5 h-3 w-3 text-ink/35" />
            <div className="min-w-0">
              <p className="text-[10px] text-ink/40">{row.label}</p>
              <p className="truncate text-[11px] text-ink/75">{row.value}</p>
            </div>
          </div>
        ))}
        <div className="rounded border border-[#E4E7EC] p-2">
          <p className="text-[10px] font-semibold text-ink/70">Etiquetas</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {["interesse", "WhatsApp", "orçamento enviado"].map((tag) => (
              <span key={tag} className="rounded-sm bg-[#EFF4FF] px-1.5 py-0.5 text-[9px] text-[#2563EB]">
                {tag}
              </span>
            ))}
            <span className="rounded-sm border border-dashed border-[#E4E7EC] px-1.5 py-0.5 text-[9px] text-ink/35">
              + etiqueta
            </span>
          </div>
        </div>
        <div className="rounded border border-[#E4E7EC] p-2">
          <p className="text-[10px] font-semibold text-ink/70">Notas internas</p>
          <p className="mt-0.5 text-[10px] leading-snug text-ink/45">
            Prefere contato após 18h. Pediu proposta para 2 lojas.
          </p>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[#0A7D57]">
          <Check className="h-3 w-3" /> Consentimento LGPD registrado
        </div>
      </div>
    </div>
  </div>
);

/* ---------- 4. agentes ---------- */

const AgentScreen = () => {
  const agents = [
    ["Ana Paula", "ana@exemplo.com.br", "Administrador", "Disponível", "12", "1m 48s"],
    ["Bruno Lima", "bruno@exemplo.com.br", "Agente", "Disponível", "9", "2m 31s"],
    ["Carla Dias", "carla@exemplo.com.br", "Agente", "Ocupado", "7", "2m 55s"],
    ["Diego Rocha", "diego@exemplo.com.br", "Agente", "Offline", "5", "3m 02s"],
    ["Elisa Prado", "elisa@exemplo.com.br", "Agente", "Disponível", "6", "2m 12s"],
  ];

  return (
    <div className="h-[470px] bg-white text-[12px]">
      <PanelHead title="Agentes" hint="5 de 8 assentos em uso · limite 10" action="Agente" />
      <div className="grid grid-cols-3 gap-2 p-3">
        {[
          ["Online agora", "3"],
          ["Conversas abertas", "39"],
          ["Assentos livres", "2"],
        ].map(([label, value]) => (
          <div key={label} className="rounded border border-[#E4E7EC] p-2">
            <p className="text-[10px] text-ink/45">{label}</p>
            <p className="font-display text-lg font-semibold text-ink">{value}</p>
          </div>
        ))}
      </div>
      <table className="w-full text-left text-[11px]">
        <thead className="border-y border-[#E4E7EC] bg-[#F7F8FA] text-ink/45">
          <tr>
            <Th>Agente</Th>
            <Th className="hidden sm:table-cell">Função</Th>
            <Th>Status</Th>
            <Th className="hidden md:table-cell">Abertas</Th>
            <Th className="hidden md:table-cell">1ª resp.</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {agents.map(([name, mail, role, status, open, first]) => (
            <tr key={mail}>
              <td className="px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#2563EB]/10 text-[9px] font-semibold text-[#2563EB]">
                    {name.slice(0, 2)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink/85">{name}</p>
                    <p className="truncate text-[9px] text-ink/40">{mail}</p>
                  </div>
                </div>
              </td>
              <td className="hidden px-3 py-2 text-ink/55 sm:table-cell">{role}</td>
              <td className="px-3 py-2">
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[9px] font-medium ${
                    status === "Disponível"
                      ? "bg-[#E4F3EC] text-[#0A7D57]"
                      : status === "Ocupado"
                        ? "bg-[#FEF3C7] text-[#92400E]"
                        : "bg-[#F0F2F5] text-ink/45"
                  }`}
                >
                  {status}
                </span>
              </td>
              <td className="hidden px-3 py-2 text-ink/60 md:table-cell">{open}</td>
              <td className="hidden px-3 py-2 text-ink/60 md:table-cell">{first}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-3 py-2 text-[10px] text-ink/40">
        A disponibilidade reflete a sessão aberta: fechar o navegador coloca o agente como offline.
      </p>
    </div>
  );
};

/* ---------- 5. times ---------- */

const TeamsScreen = () => {
  const teams = [
    ["Suporte", "6 agentes", "WhatsApp · chat do site", "8 na fila", "23"],
    ["Comercial", "3 agentes", "WhatsApp · Instagram", "2 na fila", "11"],
    ["Financeiro", "2 agentes", "WhatsApp", "0 na fila", "4"],
  ];

  return (
    <div className="h-[470px] bg-white text-[12px]">
      <PanelHead title="Times" hint="fila separada por assunto, com roteamento próprio" action="Time" />
      <div className="grid gap-2 p-3 md:grid-cols-3">
        {teams.map(([name, members, inboxes, queue, resolved]) => (
          <div key={name} className="rounded border border-[#E4E7EC] p-2.5">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-ink">{name}</p>
              <Users className="h-3.5 w-3.5 text-ink/30" />
            </div>
            <p className="mt-0.5 text-[10px] text-ink/45">{members}</p>
            <p className="mt-2 text-[10px] leading-snug text-ink/55">{inboxes}</p>
            <div className="mt-2 flex items-center justify-between border-t border-[#F0F2F5] pt-2 text-[10px]">
              <span className={queue.startsWith("0") ? "text-ink/40" : "text-[#B45309]"}>{queue}</span>
              <span className="text-ink/40">{resolved} resolvidas</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 rounded border border-[#E4E7EC]">
        <p className="border-b border-[#F0F2F5] px-2.5 py-2 text-[11px] font-semibold text-ink/70">
          Distribuição automática
        </p>
        <div className="divide-y divide-[#F0F2F5] text-[10px]">
          {[
            ["Etiqueta “financeiro”", "→ Time Financeiro"],
            ["Etiqueta “orçamento”", "→ Time Comercial"],
            ["Sem etiqueta", "→ Time Suporte"],
            ["Fora do horário", "→ Fila geral (24h)"],
          ].map(([rule, action]) => (
            <div key={rule} className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-ink/55">{rule}</span>
              <span className="text-ink/75">{action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------- 6. automação ---------- */

const AutomationScreen = () => {
  const rules = [
    ["Boas-vindas fora do horário", "Conversa criada fora do horário", "Enviar mensagem + etiqueta “fora-horário”", true],
    ["Encaminhar financeiro", "Mensagem contém “boleto”", "Etiquetar + atribuir Time Financeiro", true],
    ["Follow-up sem resposta", "Sem resposta há 24h", "Enviar lembrete + prioridade alta", false],
    ["Cliente antigo", "Contato com etiqueta “cliente”", "Atribuir ao responsável anterior", true],
  ];

  return (
    <div className="h-[470px] bg-white text-[12px]">
      <PanelHead title="Automação" hint="regras avaliadas a cada evento da conversa" action="Regra" />
      <div className="divide-y divide-[#F0F2F5]">
        {rules.map(([name, when, then, active]) => (
          <div key={name as string} className="flex items-start gap-3 px-3 py-2.5">
            <span
              className={`mt-1 inline-flex h-3.5 w-6 shrink-0 items-center rounded-full p-0.5 ${
                active ? "bg-[#0A7D57]" : "bg-[#D5DAE1]"
              }`}
              aria-hidden
            >
              <span
                className={`h-2.5 w-2.5 rounded-full bg-white transition-transform ${
                  active ? "translate-x-2.5" : ""
                }`}
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink/85">{name}</p>
              <p className="mt-1 text-[10px] text-ink/50">
                <span className="font-medium text-ink/60">Quando</span> {when}
              </p>
              <p className="text-[10px] text-ink/50">
                <span className="font-medium text-ink/60">Então</span> {then}
              </p>
            </div>
            <span
              className={`rounded px-1.5 py-0.5 text-[9px] ${
                active ? "bg-[#E4F3EC] text-[#0A7D57]" : "bg-[#F0F2F5] text-ink/40"
              }`}
            >
              {active ? "Ativa" : "Pausada"}
            </span>
          </div>
        ))}
      </div>
      <p className="px-3 py-2 text-[10px] text-ink/40">
        As regras rodam na ordem da lista; a primeira que casa aplica as ações.
      </p>
    </div>
  );
};

/* ---------- 7. macros ---------- */

const MacroScreen = () => (
  <div className="h-[470px] bg-white text-[12px]">
    <PanelHead title="Macros" hint="ações em lote, aplicadas na conversa aberta" action="Macro" />
    <div className="divide-y divide-[#F0F2F5]">
      {[
        ["Fechar como resolvida", "Resolver conversa · etiquetar “resolvido” · nota interna", "usada 412×"],
        ["Encaminhar financeiro", "Transferir para Time Financeiro · etiquetar “financeiro”", "usada 186×"],
        ["Cliente irritado", "Prioridade alta · atribuir ao supervisor · nota", "usada 54×"],
        ["Pós-venda", "Etiquetar “pós-venda” · agendar follow-up em 7 dias", "usada 97×"],
      ].map(([name, actions, usage]) => (
        <div key={name} className="flex items-start justify-between gap-3 px-3 py-2.5">
          <div>
            <p className="font-semibold text-ink/85">{name}</p>
            <p className="mt-0.5 text-[10px] text-ink/50">{actions}</p>
          </div>
          <span className="shrink-0 text-[9px] text-ink/35">{usage}</span>
        </div>
      ))}
    </div>
    <div className="m-3 rounded border border-[#E4E7EC] p-2.5">
      <p className="text-[11px] font-semibold text-ink/70">Aplicar macro</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {["Fechar como resolvida", "Pós-venda", "Cliente irritado"].map((macro) => (
          <span key={macro} className="rounded border border-[#E4E7EC] px-2 py-1 text-[10px] text-ink/60">
            {macro}
          </span>
        ))}
      </div>
    </div>
  </div>
);

/* ---------- 8. funções personalizadas ---------- */

const RoleScreen = () => {
  const rows = [
    ["Conversas", "Ver", "Ver e responder", "Ver e responder", "Administrar"],
    ["Contatos", "Ver", "Ver e editar", "Ver e editar", "Administrar"],
    ["Relatórios", "—", "Ver próprios", "Ver todos", "Administrar"],
    ["Etiquetas", "—", "Aplicar", "Criar e aplicar", "Administrar"],
    ["Configurações", "—", "—", "Ver", "Administrar"],
  ];

  return (
    <div className="h-[470px] bg-white text-[12px]">
      <PanelHead title="Funções personalizadas" hint="permissão por módulo, além do papel padrão" action="Função" />
      <table className="w-full text-left text-[11px]">
        <thead className="border-y border-[#E4E7EC] bg-[#F7F8FA] text-ink/45">
          <tr>
            <Th>Módulo</Th>
            <Th>Visualizador</Th>
            <Th>Atendente</Th>
            <Th className="hidden sm:table-cell">Supervisor</Th>
            <Th className="hidden sm:table-cell">Admin</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {rows.map((row) => (
            <tr key={row[0]}>
              <td className="px-3 py-2 font-medium text-ink/80">{row[0]}</td>
              {row.slice(1).map((cell, index) => (
                <td
                  key={index}
                  className={`px-3 py-2 text-[10px] ${index >= 2 ? "hidden sm:table-cell" : ""} ${
                    cell === "—" ? "text-ink/25" : "text-ink/60"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="m-3 flex items-start gap-2 rounded border border-[#E4E7EC] p-2.5">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 text-[#0A7D57]" />
        <p className="text-[10px] leading-snug text-ink/55">
          A função define o que o agente vê no painel. O papel (administrador ou agente) continua
          definindo o acesso à conta.
        </p>
      </div>
    </div>
  );
};

/* ---------- 9. SLA ---------- */

const SlaScreen = () => {
  const policies = [
    ["WhatsApp · Comercial", "Primeira resposta 5 min", "Resolução 4 h", "96%"],
    ["WhatsApp · Suporte", "Primeira resposta 15 min", "Resolução 8 h", "91%"],
    ["Chat do site", "Primeira resposta 2 min", "Resolução 1 h", "88%"],
  ];

  return (
    <div className="h-[470px] bg-white text-[12px]">
      <PanelHead title="Acordo de Nível de Serviço" hint="prazo por caixa de entrada, medido em cada conversa" action="Política" />
      <div className="divide-y divide-[#F0F2F5]">
        {policies.map(([name, first, resolution, hit]) => (
          <div key={name} className="px-3 py-2.5">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-ink/85">{name}</p>
              <span className="rounded-full bg-[#E4F3EC] px-1.5 py-0.5 text-[9px] font-medium text-[#0A7D57]">
                Aplicada
              </span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-ink/50">
              <span>{first}</span>
              <span>{resolution}</span>
              <span className="text-ink/70">Cumprido em {hit} das conversas</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[#F0F2F5]">
              <div className="h-full rounded-full bg-[#0A7D57]" style={{ width: hit }} />
            </div>
          </div>
        ))}
      </div>
      <div className="m-3 rounded border border-[#E4E7EC] p-2.5 text-[10px] text-ink/55">
        Estouro de SLA aparece na lista de conversas com etiqueta própria e entra no relatório do time.
      </div>
    </div>
  );
};

/* ---------- 10. integrações ---------- */

const IntegrationScreen = () => {
  const apps = [
    ["Slack", "Aviso de conversa nova e botão para assumir no canal", "Conectado"],
    ["Linear", "Abre issue a partir da conversa, com link de volta", "Conectado"],
    ["Webhook", "POST em cada evento de conversa e mensagem", "Conectado"],
    ["Google Sheets", "Exporta contatos e conversas resolvidas", "Disponível"],
    ["Shopify", "Puxa pedido e cliente pelo telefone", "Disponível"],
    ["Zapier", "Gatilhos e ações sem código", "Disponível"],
  ];

  return (
    <div className="h-[470px] bg-white text-[12px]">
      <PanelHead title="Integrações" hint="6 disponíveis · 3 conectadas nesta conta" />
      <div className="grid gap-2 p-3 sm:grid-cols-2">
        {apps.map(([name, description, state]) => (
          <div key={name} className="rounded border border-[#E4E7EC] p-2.5">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-ink/85">{name}</p>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9px] font-medium ${
                  state === "Conectado" ? "bg-[#E4F3EC] text-[#0A7D57]" : "bg-[#F0F2F5] text-ink/45"
                }`}
              >
                {state}
              </span>
            </div>
            <p className="mt-1 text-[10px] leading-snug text-ink/50">{description}</p>
          </div>
        ))}
      </div>
      <div className="mx-3 flex items-center gap-2 rounded border border-dashed border-[#E4E7EC] p-2 text-[10px] text-ink/40">
        <Zap className="h-3 w-3" /> API aberta: qualquer sistema interno pode criar conversa e enviar mensagem.
      </div>
    </div>
  );
};

/* ---------- 11. apps de dashboard ---------- */

const DashboardAppsScreen = () => (
  <div className="h-[470px] bg-white text-[12px]">
    <PanelHead title="Apps de dashboard" hint="painel próprio embutido ao lado da conversa" action="App" />
    <div className="grid gap-2 p-3 sm:grid-cols-[190px_1fr]">
      <div className="space-y-1.5">
        {[
          ["Pedido do cliente", "loja.exemplo.com/pedidos", true],
          ["Histórico de faturas", "erp.exemplo.com/faturas", false],
          ["Ficha de crédito", "credito.exemplo.com", false],
        ].map(([name, url, active]) => (
          <div
            key={name as string}
            className={`rounded border p-2 ${active ? "border-[#2563EB] bg-[#EFF4FF]" : "border-[#E4E7EC]"}`}
          >
            <p className="text-[11px] font-semibold text-ink/85">{name}</p>
            <p className="truncate text-[9px] text-ink/40">{url}</p>
          </div>
        ))}
      </div>
      <div className="rounded border border-[#E4E7EC]">
        <div className="flex items-center gap-1.5 border-b border-[#F0F2F5] px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0A7D57]" aria-hidden />
          <p className="text-[10px] text-ink/45">loja.exemplo.com/pedidos · +55 81 90000-0101</p>
        </div>
        <div className="space-y-2 p-2.5 text-[10px]">
          <div className="flex items-center justify-between border-b border-[#F0F2F5] pb-1.5">
            <span className="text-ink/45">Pedido</span>
            <span className="font-medium text-ink/80">#1042 · enviado</span>
          </div>
          <div className="flex items-center justify-between border-b border-[#F0F2F5] pb-1.5">
            <span className="text-ink/45">Valor</span>
            <span className="text-ink/80">R$ 428,00</span>
          </div>
          <div className="flex items-center justify-between border-b border-[#F0F2F5] pb-1.5">
            <span className="text-ink/45">Entrega</span>
            <span className="text-ink/80">prevista hoje</span>
          </div>
          <p className="text-ink/40">
            O app roda dentro do painel, com o mesmo telefone do contato — sem copiar e colar.
          </p>
        </div>
      </div>
    </div>
  </div>
);

/* ---------- 12. app mobile ---------- */

const MobileAppScreen = () => (
  <div className="flex h-[470px] items-center justify-center gap-8 bg-[#F7F8FA] px-4 md:gap-16">
    <div className="w-[212px] rounded-[26px] border-[6px] border-ink/85 bg-white shadow-xl md:w-[236px]">
      <div className="flex items-center justify-between px-3 pt-2 text-[8px] text-ink/40">
        <span>21:04</span>
        <span>4G</span>
      </div>
      <div className="flex items-center justify-between px-3 py-1.5">
        <p className="text-[11px] font-semibold text-ink">Conversas</p>
        <span className="text-[9px] text-[#2563EB]">Filtros</span>
      </div>
      <div className="divide-y divide-[#F0F2F5]">
        {conversations.slice(0, 4).map((conversation) => (
          <div key={conversation.name} className="flex items-start gap-1.5 px-2.5 py-1.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#2563EB]/10 text-[8px] font-semibold text-[#2563EB]">
              {conversation.name.slice(0, 2)}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-1">
                <p className="truncate text-[9px] font-semibold text-ink/85">{conversation.name}</p>
                <span className="text-[7px] text-ink/35">{conversation.time}</span>
              </div>
              <p className="truncate text-[8px] text-ink/50">{conversation.preview}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-around border-t border-[#F0F2F5] px-2 py-1.5 text-[7px] text-ink/40">
        <span className="text-[#2563EB]">Conversas</span>
        <span>Contatos</span>
        <span>Avisos</span>
      </div>
      <div className="h-4" />
    </div>

    <div className="hidden max-w-[34ch] sm:block">
      <p className="font-display text-base font-semibold text-ink">O atendimento no bolso</p>
      <p className="mt-1.5 text-[11px] leading-relaxed text-ink/55">
        App para Android e iOS com a mesma caixa de entrada: lista de conversas, resposta rápida,
        notificação de mensagem nova e troca de status do agente.
      </p>
      <ul className="mt-2.5 space-y-1 text-[10px] text-ink/55">
        {["Notificação push por conversa atribuída", "Responder sem abrir o computador", "Mesmo histórico e etiquetas da versão web"].map(
          (item) => (
            <li key={item} className="flex items-start gap-1.5">
              <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#0A7D57]" />
              {item}
            </li>
          ),
        )}
      </ul>
    </div>
  </div>
);

/* ---------- 13. fluxo de conversa ---------- */

const FlowScreen = () => (
  <div className="h-[470px] bg-white p-3 text-[12px]">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-[13px] font-semibold text-ink">Fluxo de conversa</p>
        <p className="text-[10px] text-ink/45">WhatsApp · aplicado antes da fila humana</p>
      </div>
      <span className="flex items-center gap-1 rounded border border-[#E4E7EC] px-2 py-1 text-[10px] text-ink/55">
        <Workflow className="h-2.5 w-2.5" /> Rascunho salvo
      </span>
    </div>

    <div className="mt-3 space-y-1.5">
      {[
        { kind: "Mensagem", text: "“Oi! Aqui é da Loja Exemplo. Em que posso ajudar?”", icon: MessageSquare },
        { kind: "Condição", text: "Resposta contém “boleto” ou “segunda via”", icon: Bot },
        { kind: "Ação", text: "Etiquetar “financeiro” e atribuir ao Time Financeiro", icon: Tag },
        { kind: "Mensagem", text: "“Já chamei alguém do financeiro, um instante.”", icon: MessageSquare },
        { kind: "Ação", text: "Se ninguém responder em 10 min, distribuir na fila geral", icon: Clock },
      ].map((step, index) => (
        <div key={index} className="flex items-start gap-2">
          <div className="flex flex-col items-center">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#EFF4FF] text-[#2563EB]">
              <step.icon className="h-3 w-3" />
            </span>
            {index < 4 && <span className="mt-0.5 h-4 w-px bg-[#E4E7EC]" aria-hidden />}
          </div>
          <div className="flex-1 rounded border border-[#E4E7EC] px-2.5 py-1.5">
            <p className="text-[9px] uppercase tracking-wide text-ink/35">{step.kind}</p>
            <p className="text-[10px] leading-snug text-ink/70">{step.text}</p>
          </div>
        </div>
      ))}
    </div>

    <p className="mt-3 text-[10px] text-ink/40">
      O fluxo entrega a conversa já classificada: o atendente recebe com etiqueta e time definidos.
    </p>
  </div>
);

/* ---------- 14. relatórios ---------- */

const Metrics = () => {
  const cards = [
    { label: "Conversas abertas", value: "128", delta: "+18 hoje" },
    { label: "1ª resposta", value: "2m 14s", delta: "-31s na semana" },
    { label: "Resolvidas", value: "92%", delta: "+4 p.p." },
    { label: "CSAT", value: "4,7", delta: "de 5 · 214 notas" },
  ];

  const days = [
    ["seg", 46],
    ["ter", 58],
    ["qua", 51],
    ["qui", 72],
    ["sex", 84],
    ["sáb", 39],
    ["dom", 27],
  ] as const;

  const agents = [
    ["Ana Paula", "41", "1m 48s", "96%"],
    ["Bruno Lima", "38", "2m 31s", "91%"],
    ["Carla Dias", "29", "3m 02s", "88%"],
  ];

  return (
    <div className="h-[470px] bg-white p-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-ink">Relatórios · Visão geral</h4>
          <p className="text-[11px] text-ink/45">Últimos 7 dias · todas as caixas de entrada</p>
        </div>
        <span className="rounded border border-[#E4E7EC] px-2 py-1 text-[11px] text-ink/50">Exportar CSV</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded border border-[#E4E7EC] p-2.5">
            <p className="text-[11px] text-ink/50">{card.label}</p>
            <p className="font-display text-xl font-semibold text-ink">{card.value}</p>
            <p className="text-[10px] text-[#0A7D57]">{card.delta}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded border border-[#E4E7EC] p-3">
          <p className="text-[11px] font-semibold text-ink/60">Conversas por dia</p>
          <div className="mt-4">
            <div className="flex h-24 items-end gap-2">
              {days.map(([day, value]) => (
                <div
                  key={day}
                  className="flex-1 rounded-sm bg-[#2563EB]/85"
                  style={{ height: `${value}%` }}
                  title={`${day}: ${value}`}
                />
              ))}
            </div>
            <div className="mt-1.5 flex gap-2">
              {days.map(([day]) => (
                <span key={day} className="flex-1 text-center text-[10px] text-ink/40">
                  {day}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded border border-[#E4E7EC] p-3">
          <p className="text-[11px] font-semibold text-ink/60">Desempenho por atendente</p>
          <table className="mt-2 w-full text-left text-[11px]">
            <thead className="text-ink/40">
              <tr>
                <th className="py-1 font-medium">Atendente</th>
                <th className="py-1 font-medium">Resolvidas</th>
                <th className="py-1 font-medium">1ª resp.</th>
                <th className="py-1 font-medium">CSAT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {agents.map((row) => (
                <tr key={row[0]}>
                  <td className="py-1.5 font-medium text-ink/80">{row[0]}</td>
                  <td className="py-1.5 text-ink/60">{row[1]}</td>
                  <td className="py-1.5 text-ink/60">{row[2]}</td>
                  <td className="py-1.5 text-[#0A7D57]">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ---------- montagem ---------- */

const screens = [
  { id: "inbox", label: "Caixa de entrada", hint: "fila compartilhada com etiquetas e atribuição", render: () => <InboxScreen /> },
  { id: "interno", label: "Chat interno", hint: "conversa entre atendentes e times", render: () => <InternalChatScreen /> },
  { id: "contatos", label: "Contatos", hint: "base única com etiquetas e histórico", render: () => <ContactScreen /> },
  { id: "agentes", label: "Agentes", hint: "status, carga e assentos por agente", render: () => <AgentScreen /> },
  { id: "times", label: "Times", hint: "filas separadas e distribuição automática", render: () => <TeamsScreen /> },
  { id: "automacao", label: "Automação", hint: "regras quando/então na conversa", render: () => <AutomationScreen /> },
  { id: "macros", label: "Macros", hint: "ações em lote na conversa aberta", render: () => <MacroScreen /> },
  { id: "funcoes", label: "Funções", hint: "permissão por módulo e por cargo", render: () => <RoleScreen /> },
  { id: "sla", label: "SLA", hint: "prazo de resposta e resolução por caixa", render: () => <SlaScreen /> },
  { id: "integracoes", label: "Integrações", hint: "Slack, Linear, webhook, Shopify", render: () => <IntegrationScreen /> },
  { id: "apps", label: "Apps de dashboard", hint: "painel próprio embutido na conversa", render: () => <DashboardAppsScreen /> },
  { id: "mobile", label: "App mobile", hint: "Android e iOS com a mesma caixa", render: () => <MobileAppScreen /> },
  { id: "fluxos", label: "Fluxos de conversa", hint: "triagem antes da fila humana", render: () => <FlowScreen /> },
  { id: "relatorios", label: "Relatórios", hint: "tempo de resposta, resolução e CSAT", render: () => <Metrics /> },
];

const FigchatScreens = () => (
  <MockApp screens={screens} title="Figchat" subtitle="caixa de entrada · gestão · automação · relatórios" />
);

export default FigchatScreens;
