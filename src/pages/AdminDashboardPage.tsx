"use client";

import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Users, DollarSign, TrendingUp } from 'lucide-react';

const AdminDashboardPage: React.FC = () => {
  // Placeholder data - in a real app, this would come from your backend/Supabase
  const stats = [
    { title: 'Total de Clientes', value: '120', icon: Users, description: 'Novos 5 este mês' },
    { title: 'Receita Mensal', value: 'R$ 15.000', icon: DollarSign, description: 'Aumento de 10% em relação ao mês anterior' },
    { title: 'Cobranças Pendentes', value: '15', icon: TrendingUp, description: 'Total de R$ 2.500' },
  ];

  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-8 text-blue-700">Dashboard Administrativo</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-md hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-6 w-6 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-gray-500">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-3xl font-bold mb-6 text-blue-700">Visão Geral Rápida</h2>
        <Card className="p-6 shadow-md">
          <CardTitle className="text-2xl mb-4">Atividades Recentes</CardTitle>
          <ul className="space-y-3 text-gray-700">
            <li>- Novo cliente "Empresa X" cadastrado.</li>
            <li>- Cobrança #12345 para "Cliente Y" marcada como paga.</li>
            <li>- Lembrete de cobrança enviado para "Cliente Z".</li>
            <li>- Relatório de vendas de maio gerado.</li>
          </ul>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;