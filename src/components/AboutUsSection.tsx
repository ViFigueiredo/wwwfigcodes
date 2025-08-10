"use client";

import React from 'react';

const AboutUsSection: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Sobre Nós</h2>
        <p className="text-lg text-gray-600">Conheça nossa história e missão.</p>
        {/* Conteúdo sobre a empresa aqui */}
      </div>
    </section>
  );
};

export default AboutUsSection;