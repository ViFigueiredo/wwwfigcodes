"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'João Silva',
    title: 'CEO',
    company: 'InovaTech',
    text: 'A Figcodes transformou nossa presença online. O sistema que eles desenvolveram é robusto, rápido e exatamente o que precisávamos para escalar nossos negócios. Profissionalismo e qualidade definem o trabalho deles.',
    logoUrl: '/logos/logo-inova-tech.png',
  },
  {
    id: 2,
    name: 'Maria Oliveira',
    title: 'Diretora de Marketing',
    company: 'MarketUP',
    text: 'Desde que implementamos a solução da Figcodes, nossa geração de leads aumentou em 150%. A plataforma é intuitiva e o suporte da equipe é simplesmente fantástico. Recomendo fortemente!',
    logoUrl: '/logos/logo-market-up.png',
  },
  {
    id: 3,
    name: 'Carlos Pereira',
    title: 'Gerente de TI',
    company: 'Solutions & Co',
    text: 'Trabalhar com a Figcodes foi uma das melhores decisões que tomamos. Eles não apenas entregaram um produto de alta qualidade, mas também nos guiaram durante todo o processo, garantindo que tudo estivesse alinhado com nossas metas.',
    logoUrl: '/logos/logo-solutions-co.png',
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        ),
      5000 // Change slide every 5 seconds
    );

    return () => {
      resetTimeout();
    };
  }, [currentIndex]);

  const prevTestimonial = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? testimonials.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextTestimonial = () => {
    const isLastSlide = currentIndex === testimonials.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <section id="testimonials-section" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">O que nossos clientes dizem</h2>
        <p className="text-lg text-gray-600 text-center mb-12">Depoimentos de quem confia em nosso trabalho.</p>
        
        <div className="relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform ease-in-out duration-500"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="flex-[0_0_100%] min-w-0 relative px-4">
                  <div className="bg-white p-8 rounded-lg shadow-md flex flex-col md:flex-row items-center text-center md:text-left">
                    {/* Lado esquerdo - Logo */}
                    <div className="w-full md:w-1/3 mb-6 md:mb-0 md:pr-8 flex flex-col items-center">
                      <div className="w-40 h-40 mb-4 overflow-hidden rounded-full bg-gray-100 flex items-center justify-center">
                        <img src={testimonial.logoUrl} alt={`${testimonial.company} logo`} className="max-w-full max-h-full object-contain p-2" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">{testimonial.name}</h3>
                      <p className="text-gray-500">{testimonial.title} na {testimonial.company}</p>
                    </div>
                    {/* Lado direito - Depoimento */}
                    <div className="w-full md:w-2/3">
                      <p className="text-lg text-gray-600 italic">"{testimonial.text}"</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button onClick={prevTestimonial} className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors z-10 hidden sm:block">
            <ChevronLeft className="h-6 w-6 text-gray-700" />
          </button>
          <button onClick={nextTestimonial} className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors z-10 hidden sm:block">
            <ChevronRight className="h-6 w-6 text-gray-700" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;