"use client";

import React, { useState, useEffect, useCallback } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, RefreshCw, AlertTriangle } from 'lucide-react';
import { showError } from '@/utils/toast';

// Interface para clientes vindos do webhook (Asaas)
interface ExternalClient {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  cpfCnpj: string | null;
}

const AdminClientsPage: React.FC = () => {
  const [externalClients, setExternalClients] = useState<ExternalClient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const webhookUrl = import.meta.env.VITE_WEBHOOK_CLIENTES;

  const fetchAllClients = useCallback(async () => {
    if (!webhookUrl) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(webhookUrl);
      if (!response.ok) {
        throw new Error(`Falha ao buscar clientes do webhook (status: ${response.status})`);
      }
      const responseData = await response.json();
      
      let clientsFromWebhook: ExternalClient[] = [];
      if (responseData && Array.isArray(responseData.data)) {
        clientsFromWebhook = responseData.data;
      } else if (Array.isArray(responseData)) {
        clientsFromWebhook = responseData;
      }
      setExternalClients(clientsFromWebhook);
    } catch (error: any) {
      console.error('Error fetching clients:', error);
      showError(`Erro ao carregar clientes: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [webhookUrl]);

  useEffect(() => {
    fetchAllClients();
  }, [fetchAllClients]);

  if (!webhookUrl) {
    return (
      <AdminLayout>
        <h1 className="text-4xl font-bold mb-8 text-amber-600">Configuração Necessária</h1>
        <div className="bg-amber-50 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg shadow-md">
          <div className="flex">
            <div className="py-1">
              <AlertTriangle className="h-6 w-6 text-amber-500 mr-4" />
            </div>
            <div>
              <p className="font-bold text-xl">A URL de clientes não está configurada.</p>
              <p className="text-md mt-2">
                Para listar os clientes, você precisa informar a URL da sua API externa.
                Crie um arquivo chamado <code className="font-mono bg-amber-200 rounded-sm px-1 py-0.5">.env</code> na raiz do projeto e adicione a seguinte linha, substituindo pela sua URL real:
              </p>
              <pre className="bg-gray-800 text-white p-3 rounded-md mt-4 text-sm">
                VITE_WEBHOOK_CLIENTES="https://sua-api.com/clientes"
              </pre>
            </div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const filteredClients = externalClients.filter(client =>
    (client.name && client.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (client.email && client.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (client.cpfCnpj && client.cpfCnpj.includes(searchTerm))
  );

  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-8 text-blue-700">Clientes (Fonte Externa)</h1>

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
        <Button onClick={fetchAllClients} variant="outline" className="flex items-center gap-2">
          <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
          Atualizar Lista
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome/Razão Social</TableHead>
              <TableHead>Documento</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Telefone</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                  Carregando clientes...
                </TableCell>
              </TableRow>
            ) : filteredClients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                  Nenhum cliente encontrado.
                </TableCell>
              </TableRow>
            ) : (
              filteredClients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">{client.name || 'N/A'}</TableCell>
                  <TableCell>{client.cpfCnpj || 'N/A'}</TableCell>
                  <TableCell>{client.email || 'N/A'}</TableCell>
                  <TableCell>{client.phone || 'N/A'}</TableCell>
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