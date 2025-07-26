"use client";

import React from 'react';
import PricingCard from "@/components/PricingCard";

const WhatsUpLeadsSection = () => {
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
    <section id="whatsupleads-section" className="container mx-auto px-4 py-16 text-center bg-gray-100 rounded-lg shadow-inner">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">WhatsUpLeads: Automação de WhatsApp</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
        O WhatsUpLeads é a sua solução completa para envio e automação de mensagens via WhatsApp, otimizando a comunicação com seus clientes e impulsionando suas vendas.
      </p>

      {/* Video Placeholder */}
      <div className="w-full max-w-4xl mx-auto mb-16 bg-gray-200 rounded-lg overflow-hidden shadow-lg aspect-video flex items-center justify-center text-gray-500 text-lg">
        <p>Placeholder para Vídeo/Apresentação Demonstrativa</p>
      </div>

      {/* Pricing Plans */}
      <h3 className="text-3xl font-bold mb-8 text-blue-700">Escolha o Plano WhatsUpLeads Ideal</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pricingPlans.map((plan, index) => (
          <PricingCard key={index} {...plan} />
        ))}
      </div>
    </section>
  );
};

export default WhatsUpLeadsSection;