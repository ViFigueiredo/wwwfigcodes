"use client";

import React from 'react';
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[60vh] flex items-center justify-center text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
      <div className="max-w-3xl space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Seus Serviços, Nossa Expertise
        </h1>
        <p className="text-xl md:text-2xl opacity-90">
          Oferecemos soluções personalizadas para impulsionar o seu sucesso. Descubra como podemos ajudar!
        </p>
        <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 hover:text-blue-700 text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300"
          onClick={() => document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Entre em Contato
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;