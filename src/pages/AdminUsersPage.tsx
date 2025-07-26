"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Search, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import UserRegistrationForm from '@/components/UserRegistrationForm';
import { supabase } from '@/integrations/supabase/client';
import { showError, showSuccess } from '@/utils/toast';
import { User } from '@supabase/supabase-js'; // Import User type from Supabase

// Define a interface para o perfil do usuário como retornado pelo Supabase
interface ProfileFromSupabase {
  id: string;
  first_name: string | null;
  last_name: string | null;
  role: 'admin' | 'user';
  client_id: string | null;
  // Ajustado para ser um array de objetos ou null, conforme o erro de compilação
  clients: Array<{ name: string }> | null;
}

interface UserProfile {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  role: 'admin' | 'user';
  client_id: string | null;
  client_name?: string; // To store the associated client's name
}

const AdminUsersPage: React.FC = () => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        id,
        first_name,
        last_name,
        role,
        client_id,
        clients ( name )
      `)
      .order('first_name', { ascending: true });

    if (error) {
      console.error('Error fetching users:', error);
      showError('Erro ao carregar usuários.');
    } else {
      const profilesData = data as ProfileFromSupabase[]; // Cast to the defined interface
      const usersWithClientNames: UserProfile[] = profilesData.map(profile => ({
        id: profile.id,
        email: profile.id, // Temporary placeholder for email
        first_name: profile.first_name,
        last_name: profile.last_name,
        role: profile.role,
        client_id: profile.client_id,
        // Acessa o nome do cliente do primeiro elemento do array, se existir
        client_name: profile.clients?.[0]?.name || 'N/A',
      }));

      // Fetch actual emails from auth.users for display
      const { data: authUsersData, error: authUsersError } = await supabase.auth.admin.listUsers();
      if (authUsersError) {
        console.error('Error fetching auth users:', authUsersError);
        // Proceed without emails if there's an error
      } else {
        // Garante que o map retorne tuplas [string, string] para o construtor do Map
        const authUsersMap = new Map(authUsersData.users.map((u: User) => [u.id, u.email || ''] as [string, string]));
        usersWithClientNames.forEach(user => {
          // Isso agora está correto, pois authUsersMap é tipado como Map<string, string>
          user.email = authUsersMap.get(user.id) || 'Email não disponível';
        });
      }
      setUsers(usersWithClientNames);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUserSuccess = () => {
    setIsModalOpen(false);
    fetchUsers(); // Refresh the list
  };

  const handleEditUser = (userId: string) => {
    console.log(`Editar usuário com ID: ${userId}`);
    showError('Funcionalidade de edição de usuário ainda não implementada.');
  };

  const handleDeleteUser = async (userId: string) => {
    if (window.confirm('Tem certeza que deseja deletar este usuário? Esta ação é irreversível.')) {
      try {
        // Delete user from auth.users, which should cascade to profiles table
        const { error } = await supabase.auth.admin.deleteUser(userId);

        if (error) {
          throw error;
        }

        showSuccess('Usuário deletado com sucesso!');
        fetchUsers(); // Refresh the list
      } catch (error: any) {
        console.error('Error deleting user:', error);
        showError(`Erro ao deletar usuário: ${error.message || 'Erro desconhecido'}`);
      }
    }
  };

  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (user.first_name && user.first_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (user.last_name && user.last_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (user.client_name && user.client_name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-8 text-blue-700">Gerenciar Usuários</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-md">
          <Input
            type="text"
            placeholder="Buscar usuários por nome, email ou cliente..."
            className="pl-10 pr-4 py-2 border rounded-md w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
              <PlusCircle className="h-5 w-5" />
              Adicionar Usuário
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-blue-700">Cadastrar Novo Usuário</DialogTitle>
            </DialogHeader>
            <UserRegistrationForm
              onSuccess={handleAddUserSuccess}
              onCancel={() => setIsModalOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Nome Completo</TableHead>
              <TableHead>Papel</TableHead>
              <TableHead>Cliente Associado</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  Nenhum usuário encontrado.
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.email}</TableCell>
                  <TableCell>{user.first_name} {user.last_name}</TableCell>
                  <TableCell>{user.role === 'admin' ? 'Administrador' : 'Usuário Comum'}</TableCell>
                  <TableCell>{user.client_name}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleEditUser(user.id)} className="mr-2">
                      <Edit className="h-5 w-5 text-blue-500" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteUser(user.id)}>
                      <Trash2 className="h-5 w-5 text-red-500" />
                    </Button>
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

export default AdminUsersPage;