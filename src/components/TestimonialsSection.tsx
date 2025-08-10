"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

type Testimonial = {
  id: number;
  company: string;
  logo: string;
  description: string;
  testimonial: string;
};

const TestimonialsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      company: "Avantti Consultoria",
      logo: "/clientes/avantticonsultoria.jpg",
      description: "Consultoria em teleatendimento de vendas B2B e B2C",
      testimonial: "A automação implementada pela Figcodes transformou nosso processo de vendas. Conseguimos aumentar em 40% a eficiência do nosso time de teleatendimento, com uma abordagem mais assertiva e personalizada para cada cliente."
    },
    {
      id: 2,
      company: "Órigo Energia",
      logo: "/clientes/origo.png",
      description: "Fornecimento de energia compartilhada renovável",
      testimonial: "Com as soluções da Figcodes, conseguimos automatizar todo o processo de atendimento ao cliente, desde o primeiro contato até o fechamento do contrato. Isso nos permitiu escalar nosso negócio de energia renovável de forma sustentável."
    },
    {
      id: 3,
      company: "Salgaderia da Vila",
      logo: "/clientes/salgaderiadavila.jpg",
      description: "Salgados para indústrias",
      testimonial: "Nossa pequena fábrica de salgados conseguiu automatizar os pedidos e o atendimento ao cliente, reduzindo erros e aumentando a satisfação. A solução da Figcodes foi adaptada perfeitamente ao nosso modelo de negócio."
    },
    {
      id: 4,
      company: "Selfit Academias",
      logo: "/clientes/selfit.jpeg",
      description: "Maior rede de academias do nordeste do Brasil",
      testimonial: "A automação do atendimento implementada pela Figcodes nos permitiu gerenciar com eficiência o relacionamento com milhares de alunos em todas as nossas unidades. O sistema é intuitivo e nos ajudou a melhorar a experiência do cliente."
    },
  ];

  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    
    // Auto-scroll every 5 seconds
    const interval = setInterval(() => {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        emblaApi.scrollTo(0);
      }
    }, 5000);
    
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
      clearInterval(interval);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="testimonials-section" className="container mx-auto px-4 py-16 text-center bg-gray-50">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">O Que Nossos Clientes Dizem</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
        Veja como a Figcodes tem ajudado empresas a alcançar seus objetivos com automação de atendimento e vendas.
      </p>
      
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="flex-[0_0_100%] min-w-0 relative px-4">
              <div className="bg-white p-8 rounded-lg shadow-md flex flex-row items-center">
                {/* Lado esquerdo - Logo */}
                <div className="w-1/3 pr-8 flex flex-col items-center">
                  <div className="w-40 h-40 mb-4 overflow-hidden rounded-full bg-gray-100 flex items-center justify-center">
                    <img 
                      src={testimonial.logo} 
                      alt={`${testimonial.company} logo`} 
                      className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{testimonial.company}</h3>
                  <p className="text-sm text-gray-500 mb-2">{testimonial.description}</p>
                </div>
                
                {/* Separador vertical */}
                <div className="h-40 w-px bg-gray-200 mx-4"></div>
                
                {/* Lado direito - Depoimento */}
                <div className="w-2/3 text-left pl-4">
                  <p className="text-gray-600 italic mb-6 text-lg">"{testimonial.testimonial}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-center mt-8 space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full ${index === selectedIndex ? 'bg-blue-700' : 'bg-gray-300'}`}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;