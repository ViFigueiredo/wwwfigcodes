const sketchConversations = [
  { name: "Maria Oliveira", preview: "Quero sim", time: "21:02", unread: 1 },
  { name: "Mercado Central", preview: "Mensagem de áudio", time: "20:58", unread: 0 },
  { name: "Clínica Vida", preview: "Atendem convênio?", time: "20:41", unread: 0 },
  { name: "Studio Norte", preview: "Mando o comprovante hoje", time: "19:12", unread: 0 },
  { name: "Padaria Real", preview: "Repete o link do boleto?", time: "18:47", unread: 0 },
];

const InboxSketch = () => (
  <div className="overflow-hidden rounded-lg border border-line bg-white shadow-[0_18px_50px_-30px_rgba(6,13,24,.4)]">
    <div className="flex items-center gap-2 border-b border-line px-4 py-3">
      <span className="h-2 w-2 rounded-full bg-ink/20" aria-hidden />
      <span className="h-2 w-2 rounded-full bg-ink/20" aria-hidden />
      <span className="h-2 w-2 rounded-full bg-ink/20" aria-hidden />
      <span className="ml-3 text-[12px] text-ink/45">Caixa de entrada · 3 atendentes</span>
    </div>
    <div className="grid grid-cols-[128px_1fr] text-[11px] sm:grid-cols-[150px_1fr]">
      <div className="border-r border-line">
        {sketchConversations.map((conversation, index) => (
          <div
            key={conversation.name}
            className={`border-b border-line/70 px-2.5 py-2 ${index === 0 ? "bg-signal-soft/60" : ""}`}
          >
            <div className="flex items-baseline justify-between gap-1">
              <p className="truncate font-semibold text-ink/80">{conversation.name}</p>
              <span className="shrink-0 text-[9px] text-ink/35">{conversation.time}</span>
            </div>
            <div className="mt-0.5 flex items-center gap-1">
              <p className="truncate text-[10px] text-ink/50">{conversation.preview}</p>
              {conversation.unread > 0 && (
                <span className="ml-auto grid h-3.5 min-w-3.5 place-items-center rounded-full bg-signal px-1 text-[8px] font-bold text-white">
                  {conversation.unread}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-2 bg-paper p-3">
        <div className="max-w-[85%] rounded-lg border border-line bg-white px-2 py-1.5 text-[10px] leading-snug text-ink/70">
          Boa noite! Como funciona o atendimento de vocês?
        </div>
        <div className="ml-auto max-w-[88%] rounded-lg bg-signal-soft px-2 py-1.5 text-[10px] leading-snug text-ink/80">
          A gente configura o seu WhatsApp para responder na hora. Quer ver com o número da loja?
        </div>
        <div className="max-w-[60%] rounded-lg border border-line bg-white px-2 py-1.5 text-[10px] leading-snug text-ink/70">
          Quero sim
        </div>
        <div className="ml-auto max-w-[88%] rounded-lg bg-signal-soft px-2 py-1.5 text-[10px] leading-snug text-ink/80">
          Perfeito. Me confirma o nome da loja que eu ligo hoje ainda.
        </div>
        <div className="flex items-center gap-1.5 rounded border border-line bg-white px-2 py-1.5 text-[9px] text-ink/35">
          Escreva uma resposta…
          <span className="ml-auto rounded bg-signal px-1.5 py-0.5 text-[8px] font-semibold text-white">
            Enviar
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default InboxSketch;
