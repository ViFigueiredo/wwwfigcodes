"use client";

import React from 'react';
import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import PricingCard from "@/components/PricingCard";
import { Laptop, Code, Megaphone, LayoutDashboard, TrendingUp, Users } from 'lucide-react';

const Index = () => {
  const services = [
    {
      icon: Laptop,
      title: "Desenvolvimento Web",
      description: "Criação de sites modernos e responsivos, e-commerce e aplicações web personalizadas para sua marca."
    },
    {
      icon: Code,
      title: "Consultoria de Software",
      description: "Análise e otimização de sistemas, arquitetura de software e mentoria técnica para projetos complexos."
    },
    {
      icon: Megaphone,
      title: "Marketing Digital",
      description: "Estratégias de SEO, campanhas de anúncios e gestão de mídias sociais para impulsionar sua presença online."
    },
    {
      icon: LayoutDashboard,
      title: "Sistemas Personalizados",
      description: "Desenvolvimento de sistemas sob medida para automatizar processos internos e otimizar a gestão do seu negócio."
    },
    {
      icon: TrendingUp,
      title: "Otimização de Performance",
      description: "Análise e melhoria da performance de aplicações e sites, garantindo velocidade e eficiência para seus usuários."
    },
    {
      icon: Users,
      title: "Suporte e Manutenção",
      description: "Oferecemos suporte técnico contínuo e serviços de manutenção para garantir o funcionamento perfeito dos seus sistemas."
    }
  ];

  const generalPricingPlans = [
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
    <Layout>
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

      {/* Seção de Planos Gerais */}
      <section id="pricing-section" className="text-center bg-gray-100 p-10 rounded-lg shadow-inner">
        <h2 className="text-4xl font-bold mb-6 text-blue-700">Escolha o Plano Ideal para Seus Projetos</h2>
        <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
          Temos planos flexíveis para se adequar ao seu orçamento e objetivos gerais de desenvolvimento e consultoria.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {generalPricingPlans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Index;