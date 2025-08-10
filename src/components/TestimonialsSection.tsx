"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    company: 'Salgaderia da Villa',
    text: 'A automação de pedidos via WhatsApp que a Figcodes implementou foi um divisor de águas. Nossas vendas aumentaram e a organização dos pedidos melhorou 100%.',
    logoUrl: '/clientes/salgaderiadavila.jpg',
  },
  {
    id: 2,
    company: 'Avantti Consultoria',
    text: 'O sistema de gestão de clientes desenvolvido pela Figcodes otimizou todos os nossos processos internos. Ganhamos em produtividade e eficiência. Excelente trabalho!',
    logoUrl: '/clientes/avantticonsultoria.jpg',
  },
  {
    id: 3,
    company: 'Selfit Academias',
    text: 'A solução de chatbot para atendimento ao cliente superou nossas expectativas. Conseguimos atender nossos alunos de forma mais rápida e eficaz, 24 horas por dia.',
    logoUrl: '/clientes/selfit.jpeg',
  },
  {
    id: 4,
    company: 'Origo Energia',
    text: 'A Figcodes desenvolveu uma plataforma robusta que nos ajudou a gerenciar nossas operações de forma mais inteligente. A expertise técnica da equipe é impressionante.',
    logoUrl: '/clientes/origo.png',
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
        <h2 className="text-4xl font-bold text-center mb-4 text-blue-700">O que nossos clientes dizem</h2>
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
                      <div className="w-40 h-40 mb-4 overflow-hidden rounded-md bg-gray-100 flex items-center justify-center">
                        <img src={testimonial.logoUrl} alt={`${testimonial.company} logo`} className="max-w-full max-h-full object-contain p-2" />
                      </div>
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