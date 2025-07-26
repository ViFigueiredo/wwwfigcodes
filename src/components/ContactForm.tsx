"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Phone } from 'lucide-react';
import toast from 'react-hot-toast'; // Import toast for notifications

const ContactForm = () => {
  const phoneNumber = "558182180172";
  const generalMessage = encodeURIComponent("Olá! Gostaria de entrar em contato para mais informações sobre seus serviços.");

  const [formType, setFormType] = useState<"pf" | "pj">("pf");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, just log the data. In a real app, you'd send this to a backend.
    console.log({ formType, name, email, whatsapp, description });
    toast.success("Sua mensagem foi enviada! Em breve entraremos em contato.");
    // Clear form fields
    setName("");
    setEmail("");
    setWhatsapp("");
    setDescription("");
    setFormType("pf");
  };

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
            Preencha o formulário abaixo ou utilize o botão de WhatsApp.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 text-center">
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <RadioGroup
              defaultValue="pf"
              onValueChange={(value: "pf" | "pj") => setFormType(value)}
              className="flex justify-center space-x-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pf" id="pf" />
                <Label htmlFor="pf">Pessoa Física</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pj" id="pj" />
                <Label htmlFor="pj">Pessoa Jurídica</Label>
              </div>
            </RadioGroup>

            <div className="space-y-2">
              <Label htmlFor="name">{formType === "pf" ? "Seu Nome" : "Nome da Empresa"}</Label>
              <Input
                id="name"
                type="text"
                placeholder={formType === "pf" ? "Seu nome completo" : "Nome da sua empresa"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Seu Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seuemail@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="whatsapp">WhatsApp (com DDD)</Label>
              <Input
                id="whatsapp"
                type="tel"
                placeholder="(XX) XXXXX-XXXX"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Breve Descrição do Projeto/Necessidade</Label>
              <Textarea
                id="description"
                placeholder="Descreva brevemente o que você precisa ou seu projeto..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                required
              />
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg py-6 rounded-md transition-colors duration-300">
              Enviar Mensagem
            </Button>
          </form>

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