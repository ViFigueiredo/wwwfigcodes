"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { sendContactMessage, fetchPublicConfig, ApiError, type TurnstileMode } from '@/integrations/api';
import TurnstileWidget from '@/components/TurnstileWidget';
import { showSuccess, showError } from '@/utils/toast';

// Esquema de validação com Zod
const formSchema = z.object({
  name: z.string().min(2, { message: "Por favor, insira seu nome completo." }),
  email: z.string().email({ message: "Por favor, insira um email válido." }),
  message: z.string().min(10, { message: "A mensagem deve ter pelo menos 10 caracteres." }),
  personType: z.enum(["pf", "pj"], { message: "Por favor, selecione o tipo de pessoa." }),
});

/**
 * O resolver entrega os valores já validados, mas o tipo exposto ao
 * `handleSubmit` é parcial; estreitamos aqui para o payload do Worker.
 */
const toContactMessage = (values: Partial<z.infer<typeof formSchema>>) => {
  const { name, email, message, personType } = values;
  if (!name || !email || !message || (personType !== 'pf' && personType !== 'pj')) {
    return null;
  }
  return { name, email, message, personType, website: '' };
};

const ContactForm: React.FC = () => {
  const [siteKey, setSiteKey] = useState<string | null>(null);
  const [turnstileMode, setTurnstileMode] = useState<TurnstileMode | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [widgetNonce, setWidgetNonce] = useState(0);

  const handleToken = useCallback((token: string | null) => setTurnstileToken(token), []);

  useEffect(() => {
    let active = true;

    fetchPublicConfig()
      .then((config) => {
        if (!active) return;
        setSiteKey(config.turnstileSiteKey);
        setTurnstileMode(config.turnstileMode);
      })
      .catch(() => {
        if (active) setSiteKey(null);
      });

    return () => {
      active = false;
    };
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      personType: "pf", // Default para Pessoa Física
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const payload = toContactMessage(values);
      if (!payload) return;

      if (siteKey && !turnstileToken) {
        // No modo invisible não existe nada para o usuário "concluir": o token
        // é obtido em background, então pedimos apenas uma nova tentativa.
        showError(
          turnstileMode === "invisible"
            ? "Verificação de segurança em andamento. Tente enviar novamente em instantes."
            : "Conclua a verificação anti-bot antes de enviar.",
        );
        return;
      }

      await sendContactMessage({
        ...payload,
        ...(turnstileToken ? { turnstileToken } : {}),
      });

      showSuccess("Sua mensagem foi enviada com sucesso! Em breve entraremos em contato.");
      form.reset(); // Limpa o formulário após o envio
      setWidgetNonce((value) => value + 1); // token é de uso único
    } catch (error) {
      console.error(
        "Erro ao enviar mensagem:",
        error instanceof ApiError ? error.code : "unknown",
      );
      showError(
        `Erro ao enviar mensagem: ${
          error instanceof Error ? error.message : "tente novamente mais tarde."
        }`,
      );
      setWidgetNonce((value) => value + 1);
    }
  };

  return (
    <section id="contact-form" className="container mx-auto px-4 py-16 bg-white rounded-lg shadow-lg">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-700 text-center">Fale Conosco</h2>
      <p className="text-lg md:text-xl text-gray-700 mb-12 max-w-3xl mx-auto text-center">
        Tem alguma dúvida, sugestão ou quer saber mais sobre como podemos ajudar seu negócio? Entre em contato!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Contact Information */}
        <div className="space-y-6 text-gray-700 text-center md:text-left">
          <h3 className="text-xl md:text-2xl font-semibold text-blue-600">Informações de Contato</h3>
          <p className="flex items-center text-base md:text-lg justify-center md:justify-start">
            <Mail className="mr-3 text-blue-500" size={24} />
            contato@figocodes.tech
          </p>
          <p className="flex items-center text-base md:text-lg justify-center md:justify-start">
            <Phone className="mr-3 text-blue-500" size={24} />
            (81) 98218-0172 (WhatsApp)
          </p>
          <p className="text-base md:text-lg">
            Estamos disponíveis para atendê-lo de segunda a sexta-feira, das 9h às 18h. Sábado de 8h as 12h.
          </p>
          <p className="text-base md:text-lg">
            Ou preencha o formulário ao lado e entraremos em contato o mais breve possível.
          </p>
        </div>

        {/* Contact Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* PF/PJ Selection */}
            <FormField
              control={form.control}
              name="personType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base md:text-lg mb-2 block">Você é:</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-4 justify-center md:justify-start"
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
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="name" className="text-base md:text-lg">Nome Completo</FormLabel>
                  <FormControl>
                    <Input id="name" type="text" placeholder="Seu nome" className="mt-2 p-3 border rounded-md w-full focus:ring-blue-500 focus:border-blue-500" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="email" className="text-base md:text-lg">Email</FormLabel>
                  <FormControl>
                    <Input id="email" type="email" placeholder="seu.email@exemplo.com" className="mt-2 p-3 border rounded-md w-full focus:ring-blue-500 focus:border-blue-500" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="message" className="text-base md:text-lg">Mensagem</FormLabel>
                  <FormControl>
                    <Textarea id="message" placeholder="Sua mensagem..." rows={5} className="mt-2 p-3 border rounded-md w-full focus:ring-blue-500 focus:border-blue-500" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {siteKey && (
              <TurnstileWidget
                siteKey={siteKey}
                mode={turnstileMode}
                nonce={widgetNonce}
                onToken={handleToken}
              />
            )}
            <Button type="submit" className="w-full py-3 text-base md:text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">
              Enviar Mensagem
            </Button>
          </form>
        </Form>
      </div>
    </section>
  );
};

export default ContactForm;