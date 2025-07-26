"use client";

import React from 'react';
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import PricingCard from "@/components/PricingCard";
import ContactForm from "@/components/ContactForm";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Laptop, Code, Megaphone } from 'lucide-react';

const Index = () => {
  const services = [
    {
      icon: Laptop,
      title: "Desenvolvimento Web",
      description: "Criação de sites modernos e responsivos, e-commerce e aplicações web personalizadas."
    },
    {
      icon: Code,
      title: "Consultoria de Software",
      description: "Análise e otimização de sistemas, arquitetura de software e mentoria técnica."
    },
    {
      icon: Megaphone,
      title: "Marketing Digital",
      description: "Estratégias de SEO, campanhas de anúncios e gestão de mídias sociais para sua marca."
    }
  ];

  const pricingPlans = [
    {
      planName: "Básico",
      price: "R$ 499/mês",
      features: [
        "1 Serviço Principal",
        "Suporte por Email",
        "Relatórios Mensais",
        "Revisões Limitadas"
      ]
    },
    {
      planName: "Padrão",
      price: "R$ 999/mês",
      features: [
        "3 Serviços Principais",
        "Suporte Prioritário",
        "Relatórios Detalhados",
        "Revisões Ilimitadas",
        "Consultoria Estratégica"
      ],
      isPopular: true
    },
    {
      planName: "Premium",
      price: "R$ 1999/mês",
      features: [
        "Todos os Serviços",
        "Suporte Dedicado 24/7",
        "Relatórios Personalizados",
        "Reuniões Semanais",
        "Gestão Completa de Projeto"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <HeroSection />

      <main className="container mx-auto px-4 py-16 space-y-20">
        {/* Seção de Serviços */}
        <section id="services-section" className="text-center">
          <h2 className="text-4xl font-bold mb-6 text-blue-700">Nossos Serviços</h2>
          <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
            Oferecemos uma gama completa de serviços para atender às suas necessidades e superar suas expectativas.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </section>

        {/* Seção de Planos */}
        <section id="pricing-section" className="text-center bg-gray-100 p-10 rounded-lg shadow-inner">
          <h2 className="text-4xl font-bold mb-6 text-blue-700">Escolha o Plano Ideal</h2>
          <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
            Temos planos flexíveis para se adequar ao seu orçamento e objetivos.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <PricingCard key={index} {...plan} />
            ))}
          </div>
        </section>

        {/* Seção de Contato */}
        <section id="contact-section" className="text-center">
          <h2 className="text-4xl font-bold mb-6 text-blue-700">Fale Conosco</h2>
          <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
            Estamos prontos para ouvir suas ideias e transformá-las em realidade.
          </p>
          <ContactForm />
        </section>
      </main>

      <MadeWithDyad />
    </div>
  );
};

export default Index;