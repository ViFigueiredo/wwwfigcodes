const pains = [
  {
    title: "O lead esfria antes da resposta",
    body: "Ele chama às 21h. Alguém responde às 9h do dia seguinte. Nesse intervalo, o concorrente já mandou orçamento e fechou.",
  },
  {
    title: "Sua equipe copia e cola dado",
    body: "Pedido no WhatsApp, cliente na planilha, cobrança no banco. Três pessoas digitando a mesma informação e nenhuma versão igual.",
  },
  {
    title: "Cada sistema fala uma língua",
    body: "O WhatsApp não conversa com o CRM. O CRM não conversa com o financeiro. O cliente liga para saber o que o próprio sistema deveria mostrar.",
  },
];

const PainSection = () => {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="kicker reveal">Onde o dinheiro vaza</p>
            <h2 className="reveal mt-4 max-w-[16ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
              O problema não está no anúncio. Está no meio do caminho.
            </h2>
          </div>

          <div className="md:col-span-7">
            <ol className="border-t border-ink/15">
              {pains.map((pain) => (
                <li key={pain.title} className="reveal border-b border-ink/15 py-7">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">
                    {pain.title}
                  </h3>
                  <p className="mt-2 max-w-[58ch] leading-relaxed text-ink/65">{pain.body}</p>
                </li>
              ))}
            </ol>
            <p className="reveal mt-6 max-w-[54ch] leading-relaxed text-ink/75">
              A Figcodes conecta as pontas: mensagem, atendimento, dado e cobrança.{" "}
              <a href="#servicos" className="font-semibold text-signal underline decoration-signal/30 underline-offset-4 hover:decoration-signal">
                Veja por onde começar
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainSection;
