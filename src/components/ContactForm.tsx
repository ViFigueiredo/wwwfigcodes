"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
  email: z.string().email({
    message: "Por favor, insira um endereço de e-mail válido.",
  }),
  message: z.string().min(10, {
    message: "A mensagem deve ter pelo menos 10 caracteres.",
  }),
});

export function ContactForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const loadingToastId = toast.loading("Enviando sua mensagem...");
    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: JSON.stringify(values),
      });

      if (error) {
        throw error;
      }

      if (data && data.success) {
        toast.success("Mensagem enviada com sucesso!", { id: loadingToastId });
        form.reset(); // Limpa o formulário após o envio
      } else {
        // Handle cases where data is returned but success is false or undefined
        throw new Error(data?.message || "Erro desconhecido ao enviar a mensagem.");
      }
    } catch (error: any) {
      console.error("Erro ao enviar e-mail:", error);
      toast.error(`Falha ao enviar mensagem: ${error.message || "Tente novamente."}`, { id: loadingToastId });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome</FormLabel>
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
              <FormLabel>Email</FormLabel>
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
              <FormLabel>Mensagem</FormLabel>
              <FormControl>
                <Textarea id="message" placeholder="Sua mensagem..." className="mt-2 p-3 border rounded-md w-full focus:ring-blue-500 focus:border-blue-500" rows={5} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
          Enviar Mensagem
        </Button>
      </form>
    </Form>
  );
}