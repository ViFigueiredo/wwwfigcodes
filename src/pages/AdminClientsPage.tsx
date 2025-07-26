"use client";

import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Search, Edit, Trash2 } from 'lucide-react';

const AdminClientsPage: React.FC = () => {
  // Placeholder data - in a real app, this would come from your Supabase 'clients' table
  const clients = [
    { id: '1', name: 'Empresa Alpha', email: 'alpha@example.com', phone: '(11) 98765-4321', asaasId: 'cus_123abc' },
    { id: '2', name: 'Cliente Beta Ltda.', email: 'beta@example.com', phone: '(21) 91234-5678', asaasId: 'cus_456def' },
    { id: '3', name: 'João Silva', email: 'joao.silva@email.com', phone: '(31) 99876-1234', asaasId: 'cus_789ghi' },
  ];

  const handleAddClient = () => {
    console.log('Abrir formulário para adicionar novo cliente');
    // TODO: Implement modal or new page for adding client
  };

  const handleEditClient = (clientId: string) => {
    console.log(`Editar cliente com ID: ${clientId}`);
    // TODO: Implement modal or new page for editing client
  };

  const handleDeleteClient = (clientId: string) => {
    console.log(`Deletar cliente com ID: ${clientId}`);
    // TODO: Implement confirmation dialog and actual deletion
  };

  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-8 text-blue-700">Gerenciar Clientes</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-md">
          <Input
            type="text"
            placeholder="Buscar clientes..."
            className="pl-10 pr-4 py-2 border rounded-md w-full"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>
        <Button onClick={handleAddClient} className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
          <PlusCircle className="h-5 w-5" />
          Adicionar Cliente
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>ID Asaas</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((client) => (
              <TableRow key={client.id}>
                <TableCell className="font-medium">{client.name}</TableCell>
                <TableCell>{client.email}</TableCell>
                <TableCell>{client.phone}</TableCell>
                <TableCell>{client.asaasId || 'N/A'}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEditClient(client.id)} className="mr-2">
                    <Edit className="h-5 w-5 text-blue-500" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteClient(client.id)}>
                    <Trash2 className="h-5 w-5 text-red-500" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
};

export default AdminClientsPage;