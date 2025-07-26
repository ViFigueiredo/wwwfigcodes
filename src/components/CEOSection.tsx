"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const CEOSection = () => {
  return (
    <section id="ceo-section" className="container mx-auto px-4 py-16 text-center bg-gray-100 rounded-lg shadow-inner">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">Sobre o CEO & Founder</h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
        <div className="flex-shrink-0">
          <img
            src="/placeholder-ceo.jpg" // Placeholder for CEO photo
            alt="Vini Figueiredo - CEO & Founder"
            className="w-48 h-48 rounded-full object-cover shadow-lg border-4 border-blue-600"
          />
        </div>
        <Card className="flex-grow text-left p-6 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-3xl font-bold text-blue-600">Vinicius Figueiredo</CardTitle>
            <CardDescription className="text-gray-700 text-lg">CEO & Fundador da Figcodes</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-base leading-relaxed">
              Com uma vasta experiência em automações e tecnologia, Vini Figueiredo é o visionário por trás da Figcodes. Sua trajetória profissional é marcada pela paixão em desenvolver soluções inovadoras que simplificam processos e impulsionam o crescimento de negócios. Vini lidera a equipe com o compromisso de entregar excelência e resultados tangíveis para cada cliente.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CEOSection;