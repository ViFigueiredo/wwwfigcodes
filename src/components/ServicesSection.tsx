"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Bot, MessageSquareMore, Cog, Brain, Globe, Send, ArrowRight } from 'lucide-react'; // 'Robot' changed to 'Bot'
import { Link } from 'react-router-dom';

const servicesData = [
  {
    title: "Chatbot",
    icon: Bot,
    modalTitle: "Chatbot (Typebot)",
    modalContent: "Fluxos de atendimento robotizados para vendas ou atendimento ao cliente podendo ser integrado inteligencia artificial ou não.",
  },
  {
    title: "Sistema de Multiatendimento",
    icon: MessageSquareMore,
    modalTitle: "Sistema de Multiatendimento (Chatwoot)",
    modalContent: "Sistema de chat que permite vários usuários conectados ao mesmo tempo em um único número de contato.",
  },
  {
    title: "Automação de Processos",
    icon: Cog,
    modalTitle: "Automação de Processos (N8N)",
    modalContent: "Sistema de coleta, leitura e escrita e workflows que pode ou não utilizar inteligencia artificial para automatizar processos.",
  },
  {
    title: "Inteligência Artificial",
    icon: Brain,
    modalTitle: "Inteligência Artificial",
    modalContent: "Implementação de soluções de IA para otimização de processos, análise de dados e tomada de decisões estratégicas.",
  },
  {
    title: "Sites e Landing Pages",
    icon: Globe,
    modalTitle: "Sites e Landing Pages",
    modalContent: "Criação de sites corporativos ou de vendas utilizando inteligencia artificial para otimização e personalização.",
  },
  {
    title: "Disparo de WhatsApp",
    icon: Send,
    modalTitle: "Disparo de WhatsApp",
    modalContent: "Apresentação do sistema WhatsUpLeads - redirecionar para a sessão desse sistema.",
    isLink: true,
    linkTo: "/whatsupleads",
    linkSectionId: "whatsupleads-intro-section"
  },
  {
    title: "Robôs Personalizados",
    icon: Bot, // Using Bot icon as 'Robot' is not available
    modalTitle: "Robôs Personalizados",
    modalContent: "Construção de robôs personalizados de acordo com a sua demanda específica, automatizando tarefas complexas e repetitivas.",
  },
];

const ServicesSection = () => {
  const phoneNumber = "5511999999999"; // Use o mesmo número de WhatsApp do HeroSection
  const whatsappQuoteMessage = encodeURIComponent("Olá! Gostaria de simular um orçamento para os serviços da Figcodes. Código: ORCAMENTO_WEB");

  return (
    <section id="services-section" className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">Nossos Serviços</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
        Descubra as soluções inovadoras que a Figcodes oferece para impulsionar o seu negócio.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            {service.icon && <service.icon className="h-12 w-12 text-blue-600 mb-4" />}
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">{service.title}</h3>
            {service.isLink ? (
              <Link
                to={`${service.linkTo}#${service.linkSectionId}`}
                className="mt-auto w-full"
              >
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-lg">
                  Saiba Mais
                </Button>
              </Link>
            ) : (
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-lg mt-auto w-full">
                    Saiba Mais
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>{service.modalTitle}</DialogTitle>
                    <DialogDescription>
                      {service.modalContent}
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="text-3xl font-bold text-blue-700 mb-6">Pronto para impulsionar seu negócio?</h3>
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Simule um orçamento personalizado e descubra como a Figcodes pode transformar sua empresa.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
        >
          <a href={`https://wa.me/${phoneNumber}?text=${whatsappQuoteMessage}`} target="_blank" rel="noopener noreferrer">
            Simular Orçamento <ArrowRight className="h-5 w-5" />
          </a>
        </Button>
      </div>
    </section>
  );
};

export default ServicesSection;