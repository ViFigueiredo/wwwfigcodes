"use client";

import React from 'react';

const WhatsUpLeadsSection = () => {
  return (
    <section id="whatsupleads-intro-section" className="container mx-auto px-4 py-16 text-center bg-gray-100 rounded-lg shadow-inner">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">WhatsUpLeads: Automação de WhatsApp</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
        O WhatsUpLeads é a sua solução completa para envio e automação de mensagens via WhatsApp, otimizando a comunicação com seus clientes e impulsionando suas vendas.
      </p>

      {/* Video Placeholder */}
      <div className="w-full max-w-4xl mx-auto mb-16 bg-gray-200 rounded-lg overflow-hidden shadow-lg aspect-video flex items-center justify-center text-gray-500 text-lg">
        <p>Placeholder para Vídeo/Apresentação Demonstrativa</p>
      </div>
    </section>
  );
};

export default WhatsUpLeadsSection;