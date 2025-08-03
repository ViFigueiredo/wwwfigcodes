"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } => "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { supabase } from '@/integrations/supabase/client';
import { showSuccess, showError, showLoading, dismissToast } from '@/utils/toast';

const ContactForm: React.FC = () => {
  const [personType, setPersonType] = useState<string>("pf");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const loadingToastId = showLoading("Enviando mensagem...");

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          personType: personType,
        },
      });

      if (error) {
        throw error;
      }

      dismissToast(loadingToastId);
      showSuccess("Mensagem enviada com sucesso! Em breve entraremos em contato.");
      setFormData({ name: '', email: '', message: '' }); // Clear form
      setPersonType("pf"); // Reset person type
    } catch (error: any) {
      dismissToast(loadingToastId);
      console.error("Erro ao enviar mensagem:", error);
      showError(`Falha ao enviar mensagem: ${error.message || 'Erro desconhecido'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-form" className="container mx-auto px-4 py-16 bg-white rounded-lg shadow-lg">
      <h2 className="text-4xl font-bold mb-6 text-blue-700 text-center">Fale Conosco</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto text-center">
        Tem alguma dúvida, sugestão ou quer saber mais sobre como podemos ajudar seu negócio? Entre em contato!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Contact Information */}
        <div className="space-y-6 text-gray-700">
          <h3 className="text-2xl font-semibold text-blue-600">Informações de Contato</h3>
          <p className="flex items-center text-lg">
            <Mail className="mr-3 text-blue-500" size={24} />
            figcodes@outlook.com.br
          </p>
          <p className="flex items-center text-lg">
            <Phone className="mr-3 text-blue-500" size={24} />
            (81) 81 98218-0172 (WhatsApp)
          </p>
          <p className="text-lg">
            Estamos disponíveis para atendê-lo de segunda a sexta-feira, das 9h às 18h. Sábado de 8h as 12h.
          </p>
          <p className="text-lg">
            Ou preencha o formulário ao lado e entraremos em contato o mais breve possível.
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* PF/PJ Selection */}
          <div>
            <Label className="text-lg mb-2 block">Você é:</Label>
            <RadioGroup defaultValue="pf" onValueChange={setPersonType} className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pf" id="pf" />
                <Label htmlFor="pf">Pessoa Física</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pj" id="pj" />
                <Label htmlFor="pj">Pessoa Jurídica</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label htmlFor="name" className="text-lg">Nome Completo</Label>
            <Input 
              id="name" 
              type="text" 
              placeholder="Seu nome" 
              className="mt-2 p-3 border rounded-md w-full focus:ring-blue-500 focus:border-blue-500" 
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <Label htmlFor="email" className="text-lg">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="seu.email@exemplo.com" 
              className="mt-2 p-3 border rounded-md w-full focus:ring-blue-500 focus:border-blue-500" 
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <Label htmlFor="message" className="text-lg">Mensagem</Label>
            <Textarea 
              id="message" 
              placeholder="Sua mensagem..." 
              rows={5} 
              className="mt-2 p-3 border rounded-md w-full focus:ring-blue-500 focus:border-blue-500" 
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>
          <Button 
            type="submit" 
            className="w-full py-3 text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;