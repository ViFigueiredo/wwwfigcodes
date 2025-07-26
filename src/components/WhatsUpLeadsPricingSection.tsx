"use client";

import React from 'react';
import PricingCard from "@/components/PricingCard";

const WhatsUpLeadsPricingSection = () => {
  const pricingPlans = [
    {
      planName: "Básico",
      price: "R$ 199/mês",
      features: [
        "Envio de até 1.000 mensagens/mês",
        "Suporte por Email",
        "Relatórios Básicos",
        "Integração Simples"
      ]
    },
    {
      planName: "Profissional",
      price: "R$ 499/mês",
      features: [
        "Envio de até 5.000 mensagens/mês",
        "Suporte Prioritário",
        "Relatórios Detalhados",
        "Automações Avançadas",
        "Integração CRM"
      ],
      isPopular: true
    },
    {
      planName: "Customizado",
      price: "Sob Consulta",
      features: [
        "Mensagens Ilimitadas",
        "Suporte Dedicado 24/7",
        "Relatórios Personalizados",
        "Desenvolvimento de Funcionalidades",
        "Integração Completa"
      ]
    }
  ];

  return (
    <section id="whatsupleads-pricing-section" className="container mx-auto px-4 py-16 text-center bg-gray-100 rounded-lg shadow-inner">
      <h3 className="text-3xl font-bold mb-8 text-blue-700">Escolha o Plano WhatsUpLeads Ideal</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pricingPlans.map((plan, index) => (
          <PricingCard key={index} {...plan} />
        ))}
      </div>
    </section>
  );
};

export default WhatsUpLeadsPricingSection;