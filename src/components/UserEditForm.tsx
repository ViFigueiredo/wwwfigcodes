"use client";

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { supabase } from '@/integrations/supabase/client';
import { showSuccess, showError } from '@/utils/toast';

const formSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(6).optional().or(z.literal('')),
  first_name: z.string().min(2),
  last_name: z.string().min(2),
  role: z.enum(["admin", "user"]),
  asaasClientId: z.string().optional(),
  is_active: z.boolean(),
});

interface ExternalClient {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  cpfCnpj: string | null;
}

interface UserEditFormProps {
  userId: string;
  initialData: {
    email: string;
    first_name: string | null;
    last_name: string | null;
    role: 'admin' | 'user';
    asaas_customer_id: string | null;
    is_active: boolean;
  };
  onSuccess: () => void;
  onCancel: () => void;
}

const UserEditForm: React.FC<UserEditFormProps> = ({ userId, initialData, onSuccess, onCancel }) => {
  const [clients, setClients] = useState<ExternalClient[]>([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: initialData.email,
      password: "",
      first_name: initialData.first_name || "",
      last_name: initialData.last_name || "",
      role: initialData.role,
      asaasClientId: initialData.asaas_customer_id || "none",
      is_active: initialData.is_active,
    },
  });

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const webhookUrl = import.meta.env.VITE_WEBHOOK_CLIENTES;
        if (!webhookUrl) {
          showError("URL do webhook de clientes não configurada.");
          return;
        }
        const response = await fetch(webhookUrl);
        if (!response.ok) throw new Error("Falha ao buscar clientes");
        const responseData = await response.json();
        const clientsFromWebhook = responseData?.data || responseData || [];
        setClients(clientsFromWebhook);
      } catch (error: any) {
        console.error("Erro ao carregar clientes:", error);
        showError(`Erro ao carregar clientes: ${error.message}`);
      }
    };
    fetchClients();
  }, []);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const selectedClientData = clients.find(c => c.id === values.asaasClientId);

      const payload = {
        userId: userId,
        email: values.email,
        password: values.password === "" ? undefined : values.password,
        first_name: values.first_name,
        last_name: values.last_name,
        role: values.role,
        is_active: values.is_active,
        asaasClientId: values.asaasClientId,
        clientData: selectedClientData,
      };

      const { error } = await supabase.functions.invoke('update-user', {
        body: payload,
      });

      if (error) throw error;

      showSuccess("Usuário atualizado com sucesso!");
      onSuccess();
    } catch (error: any) {
      console.error("Erro ao atualizar usuário:", error);
      showError(`Erro ao atualizar usuário: ${error.message}`);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel className="text-lg">Email</FormLabel><FormControl><Input type="email" placeholder="email@exemplo.com" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="password" render={({ field }) => (<FormItem><FormLabel className="text-lg">Nova Senha (Deixe em branco para não alterar)</FormLabel><FormControl><Input type="password" placeholder="********" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField control={form.control} name="first_name" render={({ field }) => (<FormItem><FormLabel className="text-lg">Primeiro Nome</FormLabel><FormControl><Input placeholder="João" {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="last_name" render={({ field }) => (<FormItem><FormLabel className="text-lg">Sobrenome</FormLabel><FormControl><Input placeholder="Silva" {...field} /></FormControl><FormMessage /></FormItem>)} />
        </div>
        <FormField control={form.control} name="role" render={({ field }) => (<FormItem><FormLabel className="text-lg">Papel</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Selecione um papel" /></SelectTrigger></FormControl><SelectContent><SelectItem value="user">Usuário Comum</SelectItem><SelectItem value="admin">Administrador</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="asaasClientId" render={({ field }) => (<FormItem><FormLabel className="text-lg">Associar a Cliente (Opcional)</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Selecione um cliente" /></SelectTrigger></FormControl><SelectContent><SelectItem value="none">Nenhum</SelectItem>{clients.map((client) => (<SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="is_active" render={({ field }) => (<FormItem className="flex flex-row items-center justify-between rounded-lg border p-4"><div className="space-y-0.5"><FormLabel className="text-base">Status do Usuário</FormLabel></div><FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl></FormItem>)} />
        <div className="flex justify-end space-x-4 mt-8">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Atualizar Usuário</Button>
        </div>
      </form>
    </Form>
  );
};

export default UserEditForm;