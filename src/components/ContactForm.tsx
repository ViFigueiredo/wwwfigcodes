"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const ContactForm = () => {
  // Substitua '5511999999999' pelo seu número de WhatsApp, incluindo o código do país e DDD.
  const phoneNumber = "5511999999999"; 
  const generalMessage = encodeURIComponent("Olá! Gostaria de entrar em contato para mais informações sobre seus serviços.");

  return (
    <Card className="w-full max-w-2xl mx-auto p-6 shadow-lg">
      <CardHeader className="text-center pb-6">
        <CardTitle className="text-3xl font-bold text-blue-600">Fale Conosco</CardTitle>
        <CardDescription className="text-gray-600 text-lg">
          Tem alguma pergunta ou quer discutir um projeto? Clique no botão abaixo para nos contatar via WhatsApp.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Button asChild className="w-full max-w-sm bg-green-500 hover:bg-green-600 text-white text-lg py-6 rounded-md transition-colors duration-300">
          <a href={`https://wa.me/${phoneNumber}?text=${generalMessage}`} target="_blank" rel="noopener noreferrer">
            Contatar via WhatsApp
          </a>
        </Button>
      </CardContent>
    </Card>
  );
};

export default ContactForm;