"use client";

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

// Define Zod schema for form validation
const formSchema = z.object({
  email: z.string().email({
    message: "Por favor, insira um email válido.",
  }).optional(),
  password: z.string().min(6, {
    message: "A senha deve ter pelo menos 6 caracteres.",
  }).optional().or(z.literal('')),
  first_name: z.string().min(2, {
    message: "O primeiro nome deve ter pelo menos 2 caracteres.",
  }),
  last_name: z.string().min(2, {
    message: "O sobrenome deve ter pelo menos 2 caracteres.",
  }),
  role: z.enum(["admin", "user"], {
    required_error: "Por favor, selecione um papel para o usuário.",
  }),
  client_id: z.string().optional(),
  is_active: z.boolean(),
});

interface UserEditFormProps {
  userId: string;
  initialData: {
    email: string;
    first_name: string | null;
    last_name: string | null;
    role: 'admin' | 'user';
    client_id: string | null;
    is_active: boolean;
  };
  onSuccess: () => void;
  onCancel: () => void;
}

interface Client {
  id: string;
  name: string;
}

const UserEditForm: React.FC<UserEditFormProps> = ({ userId, initialData, onSuccess, onCancel }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const webhookUrl = import.meta.env.VITE_WEBHOOK_CLIENTES;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: initialData.email,
      password: "",
      first_name: initialData.first_name || "",
      last_name: initialData.last_name || "",
      role: initialData.role,
      client_id: initialData.client_id || "none",
      is_active: initialData.is_active,
    },
  });

  useEffect(() => {
    const fetchClients = async () => {
      if (!webhookUrl) return;
      try {
        const response = await fetch(webhookUrl);
        if (!response.ok) throw new Error('Failed to fetch clients');
        const responseData = await response.json();
        if (Array.isArray(responseData) && responseData.length > 0 && Array.isArray(responseData[0].data)) {
          setClients(responseData[0].data.map((c: any) => ({ id: c.id, name: c.name })));
        } else {
          setClients([]);
        }
      } catch (error) {
        console.error("Erro ao carregar clientes:", error);
        showError("Erro ao carregar clientes para associação.");
        setClients([]);
      }
    };
    fetchClients();
  }, [webhookUrl]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      // Determine client_id to send to Supabase: null if "none", otherwise the selected ID
      const clientIdForDb = values.client_id !== "none" ? values.client_id : null;

      const payload = {
        userId: userId,
        email: values.email,
        password: values.password === "" ? undefined : values.password,
        first_name: values.first_name,
        last_name: values.last_name,
        role: values.role,
        client_id: clientIdForDb, // Always send client_id if provided
        is_active: values.is_active,
      };

      console.log("UserEditForm: Enviando payload para a função Edge 'update-user':", payload);

      const { data, error } = await supabase.functions.invoke('update-user', {
        body: payload,
      });

      if (error) {
        console.error("UserEditForm: Erro ao invocar função Edge 'update-user':", error);
        throw error;
      }

      console.log("UserEditForm: Resposta da função Edge 'update-user':", data);

      showSuccess("Usuário atualizado com sucesso!");
      onSuccess();
    } catch (error: any) {
      console.error("UserEditForm: Erro ao atualizar usuário:", error);
      showError(`Erro ao atualizar usuário: ${error.message || 'Erro desconhecido'}`);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="email@exemplo.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Nova Senha (Deixe em branco para não alterar)</FormLabel>
              <FormControl>
                <Input type="password" placeholder="********" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="first_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Primeiro Nome</FormLabel>
                <FormControl>
                  <Input placeholder="João" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="last_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Sobrenome</FormLabel>
                <FormControl>
                  <Input placeholder="Silva" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Papel</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um papel" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="user">Usuário Comum</SelectItem>
                  <SelectItem value="admin">Administrador</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Client ID field is now always visible */}
        <FormField
          control={form.control}
          name="client_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Associar a Cliente (Opcional)</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um cliente" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {clients.length === 0 ? (
                    <SelectItem value="none" disabled>Nenhum cliente disponível</SelectItem>
                  ) : (
                    <>
                      <SelectItem value="none">Nenhum (Usuário sem cliente específico)</SelectItem>
                      {clients.map((client) => (
                        <SelectItem key={client.id} value={client.id}>
                          {client.name}
                        </SelectItem>
                      ))}
                    </>
                  )}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="is_active"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Status do Usuário</FormLabel>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <div className="flex justify-end space-x-4 mt-8">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
            Atualizar Usuário
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default UserEditForm;