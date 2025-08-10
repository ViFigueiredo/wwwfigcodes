"use client";

import React from 'react';

const FAQSection: React.FC = () => {
  return (
    <section id="faq" className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Perguntas Frequentes</h2>
        <p className="text-lg text-gray-600">Encontre respostas para suas dúvidas.</p>
        {/* Conteúdo das FAQs aqui */}
      </div>
    </section>
  );
};

export default FAQSection;