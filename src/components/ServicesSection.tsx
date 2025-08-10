"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog, // Adicionado Dialog
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Bot, MessageSquareMore, Cog, Brain, Globe, Send, ArrowRight, ArrowLeft, ArrowRightCircle, MessageSquareText } from 'lucide-react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import PlanSimulatorModal from './PlanSimulatorModal'; // Importando o novo componente

const servicesData = [
  {
    title: "Chatbot",
    icon: MessageSquareText,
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
    icon: Bot,
    modalTitle: "Robôs Personalizados",
    modalContent: "Construção de robôs personalizados de acordo com a sua demanda específica, automatizando tarefas complexas e repetitivas.",
  },
];

const ServicesSection = () => {
  const phoneNumber = "5511999999999"; // Use o mesmo número de WhatsApp do HeroSection
  // const whatsappQuoteMessage = encodeURIComponent("Olá! Gostaria de simular um orçamento para os serviços da Figcodes. Código: ORCAMENTO_WEB"); // Removido, pois a mensagem será gerada no modal

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [scrollSnaps, setScrollSnaps] = React.useState<number[]>([]);

  const scrollTo = React.useCallback((index: number) => {
    emblaApi && emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, setScrollSnaps, onSelect]);

  return (
    <section id="services-section" className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">Nossos Serviços</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
        Descubra as soluções inovadoras que a Figcodes oferece para impulsionar o seu negócio.
      </p>

      <div className="relative mb-16">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4"> {/* Negative margin to offset padding on items */}
            {servicesData.map((service, index) => (
              <div key={index} className="flex-none w-full sm:w-1/2 lg:w-1/3 px-4"> {/* Adjust width for responsiveness */}
                <div
                  className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-xl h-full"
                >
                  {service.icon && <service.icon className="h-12 w-12 text-blue-600 mb-4" />}
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">{service.title}</h3>
                  {service.isLink ? (
                    <Link
                      to={`${service.linkTo}#${service.linkSectionId}`}
                      className="mt-auto w-full"
                    >
                      <Button variant="ghost" className="text-blue-600 hover:underline px-6 py-3 rounded-full text-lg">
                        Saiba Mais
                      </Button>
                    </Link>
                  ) : (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" className="text-blue-600 hover:underline px-6 py-3 rounded-full text-lg mt-auto w-full">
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
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <Button
          className="absolute top-1/2 left-0 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 shadow-md z-10"
          onClick={() => emblaApi && emblaApi.scrollPrev()}
          size="icon"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <Button
          className="absolute top-1/2 right-0 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 shadow-md z-10"
          onClick={() => emblaApi && emblaApi.scrollNext()}
          size="icon"
        >
          <ArrowRight className="h-6 w-6" />
        </Button>

        {/* Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              className={`h-3 w-3 rounded-full transition-colors duration-200 ${
                index === selectedIndex ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
              }`}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-3xl font-bold text-blue-700 mb-6">Pronto para impulsionar seu negócio?</h3>
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Simule um orçamento personalizado e descubra como a Figcodes pode transformar sua empresa.
        </p>
        <Dialog> {/* Adicionado Dialog para o botão de simulação */}
          <DialogTrigger asChild>
            <Button
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              Simular Orçamento <ArrowRight className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <PlanSimulatorModal services={servicesData} phoneNumber={phoneNumber} />
        </Dialog>
      </div>
    </section>
  );
};

export default ServicesSection;