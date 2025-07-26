"use client";

import React from 'react';
import ServiceCard from "@/components/ServiceCard"; // Reusing ServiceCard for advantages
import { Cloud, Server, ShieldCheck, Database, CreditCard, Lock } from 'lucide-react';

const WhyChooseUsSection = () => {
  const advantages = [
    {
      icon: Cloud,
      title: "Soluções em Nuvem",
      description: "Nossos sistemas são hospedados em infraestrutura de nuvem robusta, garantindo alta disponibilidade e escalabilidade."
    },
    {
      icon: Server,
      title: "Servidores Dedicados",
      description: "Cada cliente possui servidores dedicados, assegurando performance otimizada e segurança isolada para seus dados."
    },
    {
      icon: ShieldCheck,
      title: "Cloudflare DNS & Proxy",
      description: "Utilizamos Cloudflare para proteção avançada, otimização de tráfego e maior velocidade de carregamento."
    },
    {
      icon: Database,
      title: "Backups Automáticos",
      description: "Seus dados estão sempre seguros com rotinas de backup automáticas e redundantes, minimizando riscos."
    },
    {
      icon: CreditCard,
      title: "Pagamento Online Seguro",
      description: "Oferecemos opções de pagamento online seguras e flexíveis, facilitando a contratação dos nossos serviços."
    },
    {
      icon: Lock,
      title: "Certificados SSL/HTTPS",
      description: "Todos os nossos sistemas contam com certificados SSL e HTTPS, garantindo a criptografia e a segurança da sua informação."
    }
  ];

  return (
    <section id="why-choose-us-section" className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">Por Que Contratar a Figcodes?</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
        Descubra as vantagens exclusivas que fazem da Figcodes a parceira ideal para o sucesso do seu negócio.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {advantages.map((advantage, index) => (
          <ServiceCard key={index} {...advantage} />
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUsSection;