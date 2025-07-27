"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Download, RefreshCw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { showError, showSuccess } from '@/utils/toast';

// Interface para clientes vindos do webhook (Asaas) - com campos opcionais para segurança
interface ExternalClient {
  id: string; // asaas_customer_id, ex: "cus_..."
  name: string | null;
  email: string | null;
  phone: string | null;
  cpfCnpj: string | null;
}

// Interface para clientes no banco de dados local
interface LocalClient {
  id: string; // uuid
  asaas_customer_id: string | null;
}

const AdminClientsPage: React.FC = () => {
  const [externalClients, setExternalClients] = useState<ExternalClient[]>([]);
  const [localClients, setLocalClients] = useState<LocalClient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [importingId, setImportingId] = useState<string | null>(null);

  const fetchAllClients = useCallback(async () => {
    setLoading(true);
    try {
      // 1. Fetch from local DB to know who is already imported
      const { data: localData, error: localError } = await supabase
        .from('clients')
        .select('id, asaas_customer_id');
      if (localError) throw localError;
      setLocalClients(localData || []);

      // 2. Fetch from external webhook
      const webhookUrl = import.meta.env.VITE_WEBHOOK_CLIENTES;
      if (webhookUrl) {
        const response = await fetch(webhookUrl);
        if (!response.ok) {
          throw new Error(`Falha ao buscar clientes do webhook (status: ${response.status})`);
        }
        const responseData = await response.json();
        
        // Handle different possible API response structures correctly
        let clientsFromWebhook: ExternalClient[] = [];
        // Case 1: [ { data: [...] } ] - As provided by the user
        if (Array.isArray(responseData) && responseData.length > 0 && responseData[0] && Array.isArray(responseData[0].data)) {
          clientsFromWebhook = responseData[0].data;
        } 
        // Case 2: { data: [...] }
        else if (responseData && Array.isArray(responseData.data)) {
          clientsFromWebhook = responseData.data;
        } 
        // Case 3: [...] (a simple array of clients)
        else if (Array.isArray(responseData)) {
          clientsFromWebhook = responseData;
        }
        setExternalClients(clientsFromWebhook);
      } else {
        showError("A URL do webhook de clientes não está configurada.");
      }
    } catch (error: any) {
      console.error('Error fetching clients:', error);
      showError(`Erro ao carregar clientes: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllClients();
  }, [fetchAllClients]);

  const importedAsaasIds = useMemo(() => {
    return new Set(localClients.map(c => c.asaas_customer_id).filter(Boolean));
  }, [localClients]);

  const handleImportClient = async (client: ExternalClient) => {
    if (!client.name || !client.email) {
      showError("Não é possível importar um cliente sem nome ou email.");
      return;
    }
    setImportingId(client.id);
    try {
      const { error } = await supabase.from('clients').insert([
        {
          name: client.name,
          email: client.email,
          document: client.cpfCnpj,
          phone: client.phone,
          asaas_customer_id: client.id,
          type: client.cpfCnpj && client.cpfCnpj.length > 14 ? 'pj' : 'pf', // CNPJ has 14 digits + punctuation
        }
      ]);
      if (error) throw error;
      showSuccess(`Cliente "${client.name}" importado com sucesso!`);
      fetchAllClients(); // Refresh the entire list
    } catch (error: any) {
      console.error('Error importing client:', error);
      showError(`Erro ao importar cliente: ${error.message}`);
    } finally {
      setImportingId(null);
    }
  };

  const filteredClients = externalClients.filter(client =>
    (client.name && client.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (client.email && client.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (client.cpfCnpj && client.cpfCnpj.includes(searchTerm))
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
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  Carregando clientes do webhook...
                </TableCell>
              </TableRow>
            ) : filteredClients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  Nenhum cliente encontrado no webhook.
                </TableCell>
              </TableRow>
            ) : (
              filteredClients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">{client.name || 'N/A'}</TableCell>
                  <TableCell>{client.cpfCnpj || 'N/A'}</TableCell>
                  <TableCell>{client.email || 'N/A'}</TableCell>
                  <TableCell>{client.phone || 'N/A'}</TableCell>
                  <TableCell className="text-right">
                    {importedAsaasIds.has(client.id) ? (
                      <Button variant="ghost" disabled>Importado</Button>
                    ) : (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleImportClient(client)}
                        disabled={importingId === client.id}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        {importingId === client.id ? 'Importando...' : <><Download className="h-4 w-4 mr-2" /> Importar</>}
                      </Button>
                    )}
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