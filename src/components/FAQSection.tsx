import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Preciso trocar o sistema que já uso?",
    a: "Não necessariamente. Na maioria dos casos a gente integra o que já existe — ERP, CRM, planilha, banco. Trocar tudo é a última opção, não a primeira.",
  },
  {
    q: "Funciona com o meu número de WhatsApp?",
    a: "Sim. Trabalhamos com a API oficial do WhatsApp e com conexões externas de terceiros, para operações que precisam de outro caminho. Na conversa inicial a gente define qual serve para o seu volume.",
  },
  {
    q: "Quanto tempo leva para ver resultado?",
    a: "Fluxo simples — um chatbot, uma integração, uma landing page — entra em operação em poucos dias. Sistema sob medida vai por etapas, com algo funcionando a cada entrega.",
  },
  {
    q: "Quanto custa?",
    a: "O WhatsUpLeads tem planos mensais publicados a partir de R$ 199. Projetos sob medida recebem orçamento fechado depois do diagnóstico, com escopo e prazo definidos.",
  },
  {
    q: "E se eu não souber exatamente o que preciso?",
    a: "Esse é o caso mais comum. O diagnóstico existe para isso: a gente mapeia o processo, mostra o que dá para automatizar e o que não vale a pena.",
  },
  {
    q: "Tem suporte depois da entrega?",
    a: "Sim. Todo projeto inclui acompanhamento pós go-live, com ajuste de fluxo e suporte em horário comercial. Quem construiu atende.",
  },
];

const FAQSection = () => {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="wrap grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="kicker reveal">Dúvidas que aparecem</p>
          <h2 className="reveal mt-4 max-w-[14ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            Antes de você perguntar.
          </h2>
          <p className="reveal mt-4 max-w-[32ch] text-ink/60">
            Se a sua dúvida não estiver aqui, chama no WhatsApp. Responde gente, não bot.
          </p>
        </div>

        <div className="reveal md:col-span-8 md:pt-8">
          <Accordion type="single" collapsible className="border-t border-line">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q} className="border-b border-line">
                <AccordionTrigger className="py-5 text-left font-display text-lg font-semibold tracking-[-0.01em] text-ink hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-[62ch] pb-5 text-[15px] leading-relaxed text-ink/65">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
