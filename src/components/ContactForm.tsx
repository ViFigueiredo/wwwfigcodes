"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { showSuccess, showError } from "@/utils/toast";

const ContactForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend server.
    // For this example, we'll just show a toast notification.
    showSuccess("Sua mensagem foi enviada com sucesso! Em breve entraremos em contato.");
    // You might want to clear the form fields here
    (e.target as HTMLFormElement).reset();
  };

  return (
    <Card className="w-full max-w-2xl mx-auto p-6 shadow-lg">
      <CardHeader className="text-center pb-6">
        <CardTitle className="text-3xl font-bold text-blue-600">Entre em Contato</CardTitle>
        <CardDescription className="text-gray-600 text-lg">
          Tem alguma pergunta ou quer discutir um projeto? Preencha o formulário abaixo.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="name" className="text-lg">Nome Completo</Label>
            <Input id="name" type="text" placeholder="Seu nome" required className="mt-2 p-3 text-base" />
          </div>
          <div>
            <Label htmlFor="email" className="text-lg">Email</Label>
            <Input id="email" type="email" placeholder="seu.email@exemplo.com" required className="mt-2 p-3 text-base" />
          </div>
          <div>
            <Label htmlFor="message" className="text-lg">Mensagem</Label>
            <Textarea id="message" placeholder="Sua mensagem..." rows={5} required className="mt-2 p-3 text-base" />
          </div>
          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg py-6 rounded-md transition-colors duration-300">
            Enviar Mensagem
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;