"use client";

import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Search, Eye, Download } from 'lucide-react';

const AdminBillingPage: React.FC = () => {
  // Placeholder data - in a real app, this would come from your Supabase 'charges' table
  const charges = [
    { id: 'c1', client: 'Empresa Alpha', amount: '500.00', dueDate: '2024-08-15', status: 'pending', asaasId: 'cha_abc123' },
    { id: 'c2', client: 'Cliente Beta Ltda.', amount: '250.00', dueDate: '2024-07-20', status: 'paid', asaasId: 'cha_def456' },
    { id: 'c3', client: 'João Silva', amount: '199.90', dueDate: '2024-08-01', status: 'overdue', asaasId: 'cha_ghi789' },
  ];

  const handleCreateCharge = () => {
    console.log('Abrir formulário para criar nova cobrança');
    // TODO: Implement modal or new page for creating charge
  };

  const handleViewCharge = (chargeId: string) => {
    console.log(`Visualizar detalhes da cobrança: ${chargeId}`);
    // TODO: Implement modal or new page for charge details
  };

  const handleDownloadInvoice = (chargeId: string) => {
    console.log(`Baixar fatura para cobrança: ${chargeId}`);
    // TODO: Implement logic to download invoice (might involve Asaas API)
  };

  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-8 text-blue-700">Gerenciar Cobranças</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-md">
          <Input
            type="text"
            placeholder="Buscar cobranças..."
            className="pl-10 pr-4 py-2 border rounded-md w-full"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>
        <Button onClick={handleCreateCharge} className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
          <PlusCircle className="h-5 w-5" />
          Criar Cobrança
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente</TableHead>
              <TableHead>Valor</TableHead>
              <TableHead>Vencimento</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>ID Asaas</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {charges.map((charge) => (
              <TableRow key={charge.id}>
                <TableCell className="font-medium">{charge.client}</TableCell>
                <TableCell>R$ {charge.amount}</TableCell>
                <TableCell>{charge.dueDate}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    charge.status === 'paid' ? 'bg-green-100 text-green-800' :
                    charge.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {charge.status.charAt(0).toUpperCase() + charge.status.slice(1)}
                  </span>
                </TableCell>
                <TableCell>{charge.asaasId || 'N/A'}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleViewCharge(charge.id)} className="mr-2">
                    <Eye className="h-5 w-5 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDownloadInvoice(charge.id)}>
                    <Download className="h-5 w-5 text-blue-500" />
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

export default AdminBillingPage;