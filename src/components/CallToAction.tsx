"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';

const CallToAction: React.FC = () => {
  return (
    <section id="cta" className="py-16 bg-blue-600 text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">Pronto para Começar?</h2>
        <p className="text-lg mb-8">Entre em contato conosco hoje mesmo para saber mais.</p>
        <Link to="/contact">
          <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-full text-lg font-semibold">
            Fale Conosco
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CallToAction;