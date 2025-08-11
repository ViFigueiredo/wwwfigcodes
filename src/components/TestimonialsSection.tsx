"use client";

import React from 'react';

const testimonials = [
  {
    id: 1,
    company: 'Salgaderia da Villa',
    logoUrl: '/clientes/salgaderiadavila.jpg',
  },
  {
    id: 2,
    company: 'Avantti Consultoria',
    logoUrl: '/clientes/avantticonsultoria.jpg',
  },
  {
    id: 3,
    company: 'Selfit Academias',
    logoUrl: '/clientes/selfit.jpeg',
  },
  {
    id: 4,
    company: 'Origo Energia',
    logoUrl: '/clientes/origo.png',
  },
  {
    id: 5,
    company: 'ABA Global School',
    logoUrl: '/clientes/abaschool.png',
  }
];

function TestimonialsSection() {
  // Duplicamos as logos para criar o efeito de loop infinito
  const duplicatedLogos = [...testimonials, ...testimonials];

  return (
    <section id="testimonials-section" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-blue-700">Experiência profissional com grandes empresas</h2>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee">
            {duplicatedLogos.map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className="flex-shrink-0 px-4"
                style={{ width: '33.333%' }}
              >
                <div className="bg-white p-6 md:p-8 rounded-lg shadow-md flex items-center justify-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 overflow-hidden rounded-md bg-gray-100 flex items-center justify-center">
                    <img
                      src={testimonial.logoUrl}
                      alt={`${testimonial.company} logo`}
                      className="max-w-full max-h-full object-contain p-2 filter grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-marquee {
          animation: marquee 15s linear infinite;
        }
        
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;