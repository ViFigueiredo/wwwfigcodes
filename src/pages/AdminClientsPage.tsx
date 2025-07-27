"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search } from 'lucide-react';
import { showError } from '@/utils/toast';

// Define a interface para o cliente conforme a resposta da API Asaas/Webhook
interface AsaasClient {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  mobilePhone: string | null;
  cpfCnpj: string | null;
  personType: 'FISICA' | 'JURIDICA';
  address: string | null;
  addressNumber: string | null;
  complement: string | null;
  province: string | null; // Bairro
  city: string | null;
  cityName: string | null;
  state: string | null;
  postalCode: string | null;
}

const AdminClientsPage: React.FC = () => {
  const [clients, setClients] = useState<AsaasClient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const webhookUrl = import.meta.env.VITE_WEBHOOK_CLIENTES;

  const fetchClients = async () => {
    setLoading(true);
    console.log('Attempting to fetch clients from webhook...');
    console.log('Webhook URL:', webhookUrl);

    try {
      if (!webhookUrl) {
        const errorMessage = "Variável de ambiente VITE_WEBHOOK_CLIENTES não configurada.";
        console.error(errorMessage);
        showError(errorMessage);
        setClients([]);
        return;
      }

      const response = await fetch(webhookUrl, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
        },
      });

      console.log('Webhook Response Status:', response.status);
      console.log('Webhook Response OK:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Webhook Error Data:', errorText);
        throw new Error(`Erro ao buscar clientes do webhook: ${response.statusText}`);
      }

      const responseData = await response.json();
      console.log('Webhook Response Data:', responseData);

      // The expected response is an array with one object, which contains the actual client list in a 'data' property.
      if (Array.isArray(responseData) && responseData.length > 0 && responseData[0].data) {
        setClients(responseData[0].data || []);
        console.log('Clients loaded:', responseData[0].data ? responseData[0].data.length : 0);
      } else {
        console.warn('Webhook response format is not as expected. Setting clients to empty array.');
        setClients([]);
      }
    } catch (error: any) {
      console.error('Error fetching clients from webhook:', error);
      showError(`Erro ao carregar clientes: ${error.message || 'Erro desconhecido.'}`);
      setClients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (client.email && client.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (client.cpfCnpj && client.cpfCnpj.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-8 text-blue-700">Gerenciar Clientes</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-md">
          <Input
            type="text"
            placeholder="Buscar clientes por nome, email ou documento..."
            className="pl-10 pr-4 py-2 border rounded-md w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tipo</TableHead>
              <TableHead>Nome/Razão Social</TableHead>
              <TableHead>Documento</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>Endereço</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                  Carregando clientes...
                </TableCell>
              </TableRow>
            ) : filteredClients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                  Nenhum cliente encontrado.
                </TableCell>
              </TableRow>
            ) : (
              filteredClients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell>{client.personType === 'FISICA' ? 'PF' : 'PJ'}</TableCell>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell>{client.cpfCnpj || 'N/A'}</TableCell>
                  <TableCell>{client.email || 'N/A'}</TableCell>
                  <TableCell>{client.mobilePhone || client.phone || 'N/A'}</TableCell>
                  <TableCell>
                    {client.address ? (
                      `${client.address}, ${client.addressNumber}${client.complement ? ` - ${client.complement}` : ''}, ${client.province}, ${client.cityName || client.city} - ${client.state}, ${client.postalCode}`
                    ) : 'N/A'}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
};

export default AdminClientsPage;