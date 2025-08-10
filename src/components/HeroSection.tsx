"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight } from 'lucide-react';
import { Dialog, DialogTrigger } from "@/components/ui/dialog"; // Import Dialog and DialogTrigger
import PlanSimulatorModal from './PlanSimulatorModal'; // Import PlanSimulatorModal
import { servicesData } from './ServicesSection'; // Import servicesData

const HeroSection = () => {
  const phoneNumber = "558182180172";

  return (
    <section id="hero-section" className="relative w-full min-h-screen flex items-center justify-center text-center bg-gradient-to-r from-blue-700 to-purple-700 text-white p-4 pt-20 md:pt-0">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl">
        <div className="md:w-1/2 text-left space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight animate-fade-in-up">
            Automação Inteligente para Negócios de Verdade.
          </h1>
          <p className="text-xl md:text-2xl opacity-90 animate-fade-in-up animation-delay-200">
            Impulsione seu sucesso com soluções personalizadas em tecnologia, automação e comunicação digital.
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="bg-white text-blue-700 hover:bg-gray-100 hover:text-blue-800 text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2 animate-fade-in-up animation-delay-400"
              >
                Solicite uma Proposta <ArrowRight className="h-5 w-5" />
              </Button>
            </DialogTrigger>
            <PlanSimulatorModal services={servicesData} phoneNumber={phoneNumber} />
          </Dialog>
        </div>
        <div className="md:w-1/2 flex justify-center items-center animate-fade-in-up animation-delay-600">
          <img
            src="/placeholder-tech.svg" // Placeholder for conceptual image
            alt="Tecnologia, Automação e Comunicação Digital"
            className="w-full max-w-md h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;