"use client";

import React from 'react';

const TestimonialsSection = () => {
  return (
    <section id="testimonials-section" className="container mx-auto px-4 py-16 text-center bg-gray-50">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">O Que Nossos Clientes Dizem</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
        Veja como a Figcodes tem ajudado empresas a alcançar seus objetivos.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Placeholder for testimonials */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 italic mb-4">"A Figcodes transformou nossa operação com automação inteligente. Incrível!"</p>
          <p className="font-semibold text-gray-800">- Cliente Satisfeito 1</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 italic mb-4">"Suporte excepcional e soluções que realmente funcionam. Recomendo!"</p>
          <p className="font-semibold text-gray-800">- Cliente Satisfeito 2</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 italic mb-4">"Nossos resultados melhoraram drasticamente após a implementação das soluções da Figcodes."</p>
          <p className="font-semibold text-gray-800">- Cliente Satisfeito 3</p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;