import PricingCard from "@/components/PricingCard";

const pricingPlans = [
  {
    planName: "Básico",
    price: "R$ 199/mês",
    note: "Para operação começando a organizar o envio.",
    features: [
      "Envio de até 1.000 mensagens/mês",
      "Suporte por e-mail",
      "Relatórios básicos",
      "Integração simples",
    ],
  },
  {
    planName: "Profissional",
    price: "R$ 499/mês",
    note: "Para quem já dispara com frequência e precisa de controle.",
    features: [
      "Envio de até 5.000 mensagens/mês",
      "Suporte prioritário",
      "Relatórios detalhados",
      "Automações avançadas",
      "Integração com CRM",
    ],
    isPopular: true,
  },
  {
    planName: "Customizado",
    price: "Sob consulta",
    note: "Volume alto, múltiplos números ou regra própria.",
    features: [
      "Mensagens ilimitadas",
      "Suporte dedicado",
      "Relatórios personalizados",
      "Desenvolvimento de funcionalidades",
      "Integração completa",
    ],
  },
];

const WhatsUpLeadsPricingSection = () => {
  return (
    <section id="planos" className="bg-white py-20 md:py-24">
      <div className="wrap">
        <div className="max-w-[54ch]">
          <p className="kicker reveal">Planos</p>
          <h2 className="reveal mt-4 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            Preço publicado. Sem cotação por e-mail.
          </h2>
          <p className="reveal mt-4 leading-relaxed text-ink/65">
            Todos os planos incluem implantação, suporte em horário comercial e atualização do
            sistema.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div key={plan.planName} className="reveal">
              <PricingCard {...plan} />
            </div>
          ))}
        </div>

        <p className="reveal mt-6 text-[13px] text-ink/45">
          Valores mensais. O volume contratado é o limite de envio do mês; excedente pode ser
          combinado no plano customizado.
        </p>
      </div>
    </section>
  );
};

export default WhatsUpLeadsPricingSection;
