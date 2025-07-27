"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { supabase } from '@/integrations/supabase/client';
import { showSuccess, showError } from '@/utils/toast';

const formSchema = z.object({
  type: z.enum(["pf", "pj"]),
  name: z.string().min(2, { message: "O nome/razão social deve ter pelo menos 2 caracteres." }),
  document: z.string().optional(),
  email: z.string().email({ message: "Por favor, insira um email válido." }),
  phone: z.string().optional(),
  address_street: z.string().optional(),
  address_number: z.string().optional(),
  address_complement: z.string().optional(),
  address_neighborhood: z.string().optional(),
  address_city: z.string().optional(),
  address_state: z.string().optional(),
  address_zip_code: z.string().optional(),
});

interface ClientEditFormProps {
  clientId: string;
  initialData: z.infer<typeof formSchema>;
  onSuccess: () => void;
  onCancel: () => void;
}

const ClientEditForm: React.FC<ClientEditFormProps> = ({ clientId, initialData, onSuccess, onCancel }) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ...initialData,
      document: initialData.document || "",
      phone: initialData.phone || "",
      address_street: initialData.address_street || "",
      address_number: initialData.address_number || "",
      address_complement: initialData.address_complement || "",
      address_neighborhood: initialData.address_neighborhood || "",
      address_city: initialData.address_city || "",
      address_state: initialData.address_state || "",
      address_zip_code: initialData.address_zip_code || "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const { error } = await supabase
        .from('clients')
        .update({
            type: values.type,
            name: values.name,
            document: values.document || null,
            email: values.email,
            phone: values.phone || null,
            address_street: values.address_street || null,
            address_number: values.address_number || null,
            address_complement: values.address_complement || null,
            address_neighborhood: values.address_neighborhood || null,
            address_city: values.address_city || null,
            address_state: values.address_state || null,
            address_zip_code: values.address_zip_code || null,
        })
        .eq('id', clientId);

      if (error) throw error;

      showSuccess("Cliente atualizado com sucesso!");
      onSuccess();
    } catch (error: any) {
      console.error("Erro ao atualizar cliente:", error);
      showError(`Erro ao atualizar cliente: ${error.message}`);
    }
  };

  const selectedType = form.watch("type");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="text-lg">Tipo de Pessoa</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex space-x-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pf" id="pf-edit" />
                    <Label htmlFor="pf-edit">Pessoa Física</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pj" id="pj-edit" />
                    <Label htmlFor="pj-edit">Pessoa Jurídica</Label>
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
              <FormLabel className="text-lg">{selectedType === "pf" ? "Nome Completo" : "Razão Social"}</FormLabel>
              <FormControl>
                <Input placeholder={selectedType === "pf" ? "Nome completo do cliente" : "Razão social da empresa"} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="document"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">{selectedType === "pf" ? "CPF" : "CNPJ"}</FormLabel>
              <FormControl>
                <Input placeholder={selectedType === "pf" ? "000.000.000-00" : "00.000.000/0000-00"} {...field} />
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
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Telefone (WhatsApp)</FormLabel>
              <FormControl>
                <Input placeholder="(XX) XXXXX-XXXX" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <h3 className="text-xl font-semibold text-blue-600 mt-8 mb-4">Endereço para Cobrança (Opcional)</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField control={form.control} name="address_zip_code" render={({ field }) => (<FormItem><FormLabel>CEP</FormLabel><FormControl><Input placeholder="00000-000" {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="address_street" render={({ field }) => (<FormItem><FormLabel>Rua</FormLabel><FormControl><Input placeholder="Rua Exemplo" {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="address_number" render={({ field }) => (<FormItem><FormLabel>Número</FormLabel><FormControl><Input placeholder="123" {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="address_complement" render={({ field }) => (<FormItem><FormLabel>Complemento</FormLabel><FormControl><Input placeholder="Apto 101" {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="address_neighborhood" render={({ field }) => (<FormItem><FormLabel>Bairro</FormLabel><FormControl><Input placeholder="Centro" {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="address_city" render={({ field }) => (<FormItem><FormLabel>Cidade</FormLabel><FormControl><Input placeholder="São Paulo" {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="address_state" render={({ field }) => (<FormItem><FormLabel>Estado</FormLabel><FormControl><Input placeholder="SP" {...field} /></FormControl><FormMessage /></FormItem>)} />
        </div>

        <div className="flex justify-end space-x-4 mt-8">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
            Atualizar Cliente
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ClientEditForm;