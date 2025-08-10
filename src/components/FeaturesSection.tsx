"use client";

import React from 'react';

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Nossos Recursos</h2>
        <p className="text-lg text-gray-600">Descubra o que nos torna únicos.</p>
        {/* Conteúdo dos recursos aqui */}
      </div>
    </section>
  );
};

export default FeaturesSection;