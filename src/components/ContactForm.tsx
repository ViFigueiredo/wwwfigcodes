"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone } from 'lucide-react';

const ContactForm = () => {
  const phoneNumber = "558182180172"; // Updated WhatsApp number
  const generalMessage = encodeURIComponent("Olá! Gostaria de entrar em contato para mais informações sobre seus serviços.");
  const emailAddress = "figcodesautomacoes@outlook.com.br";

  return (
    <section id="contact-section" className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">Fale Conosco</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
        Estamos prontos para ouvir suas ideias e transformá-las em realidade. Entre em contato!
      </p>
      <Card className="w-full max-w-2xl mx-auto p-6 shadow-lg">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-3xl font-bold text-blue-600">Entre em Contato</CardTitle>
          <CardDescription className="text-gray-600 text-lg">
            Preencha o formulário ou utilize os contatos abaixo para falar com a gente.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 text-center">
          {/* Placeholder for Email Form */}
          <div className="border border-dashed border-gray-300 p-8 rounded-lg text-gray-500">
            <p className="text-lg font-semibold mb-2">Formulário de Contato (Em Breve)</p>
            <p>Um formulário simples para envio de e-mail será implementado aqui.</p>
          </div>

          {/* WhatsApp Button */}
          <Button asChild className="w-full max-w-sm bg-green-500 hover:bg-green-600 text-white text-lg py-6 rounded-md transition-colors duration-300 flex items-center justify-center gap-2 mx-auto">
            <a href={`https://wa.me/${phoneNumber}?text=${generalMessage}`} target="_blank" rel="noopener noreferrer">
              <Phone className="h-6 w-6" /> Contatar via WhatsApp
            </a>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
};

export default ContactForm;