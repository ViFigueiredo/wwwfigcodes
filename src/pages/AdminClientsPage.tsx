"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search } from 'lucide-react';
import { showError } from '@/utils/toast';

// Define a interface para o cliente conforme a resposta da API Asaas
interface AsaasClient {
  id: string; // Asaas customer ID
  name: string;
  email: string | null;
  phone: string | null;
  mobilePhone: string | null;
  cpfCnpj: string | null; // Changed from 'document' to 'cpfCnpj'
  personType: 'FISICA' | 'JURIDICA'; // 'FISICA' for PF, 'JURIDICA' for PJ
  address: string | null;
  addressNumber: string | null;
  complement: string | null;
  province: string | null; // Bairro
  city: string | null; // This might be city ID
  cityName: string | null; // This is the city name
  state: string | null; // This is the state abbreviation
  postalCode: string | null; // CEP
  company: string | null; // Added based on API response
  // Other fields from Asaas API response can be added if needed for display
}

const AdminClientsPage: React.FC = () => {
  const [clients, setClients] = useState<AsaasClient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const asaasBaseUrl = import.meta.env.VITE_ASAAS_API_URL;
  const asaasAccessToken = import.meta.env.VITE_ASAAS_ACCESS_TOKEN;

  const fetchClients = async () => {
    setLoading(true);
    console.log('Fetching clients from Asaas API...');
    console.log('Asaas Base URL:', asaasBaseUrl);
    console.log('Access Token (first 5 chars):', asaasAccessToken ? asaasAccessToken.substring(0, 5) + '...' : 'Not set');

    try {
      if (!asaasBaseUrl || !asaasAccessToken) {
        const errorMessage = "Variáveis de ambiente VITE_ASAAS_API_URL ou VITE_ASAAS_ACCESS_TOKEN não configuradas.";
        console.error(errorMessage);
        showError(errorMessage);
        setClients([]);
        return;
      }

      // Construct the full URL by appending the endpoint
      const fullUrl = `${asaasBaseUrl}/customers`;
      console.log('Full API URL:', fullUrl);

      const response = await fetch(fullUrl, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'access_token': asaasAccessToken,
        },
      });

      console.log('API Response Status:', response.status);
      console.log('API Response OK:', response.ok);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('API Error Data:', errorData);
        throw new Error(`Erro ao buscar clientes da Asaas: ${errorData.errors?.[0]?.description || response.statusText}`);
      }

      const data = await response.json();
      console.log('API Response Data:', data); // Log the full response data
      setClients(data.data || []); // Asaas API returns data in a 'data' array
      console.log('Clients loaded:', data.data ? data.data.length : 0);
    } catch (error: any) {
      console.error('Error fetching clients from Asaas:', error);
      showError(`Erro ao carregar clientes: ${error.message || 'Erro desconhecido'}`);
      setClients([]); // Clear clients on error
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
      <h1 className="text-4xl font-bold mb-8 text-blue-700">Gerenciar Clientes (Asaas)</h1>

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
        {/* Removed "Adicionar Cliente" button and Dialog */}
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
              {/* Removed "Ações" column as there are no direct actions here */}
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