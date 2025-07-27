"use client";

import React, { useState, useEffect, useCallback } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Search, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import UserRegistrationForm from '@/components/UserRegistrationForm';
import UserEditForm from '@/components/UserEditForm';
import { supabase } from '@/integrations/supabase/client';
import { showError, showSuccess } from '@/utils/toast';

interface UserProfile {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  role: 'admin' | 'user';
  client_id: string | null;
  client_name?: string;
  is_active: boolean; // Added is_active
}

const AdminUsersPage: React.FC = () => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      // Call the edge function to get combined user and profile data
      const { data: usersData, error: usersError } = await supabase.functions.invoke('get-users');
      if (usersError) throw usersError;

      // Fetch all clients to map client_id to client_name
      const webhookUrl = import.meta.env.VITE_WEBHOOK_CLIENTES;
      let clientsMap = new Map<string, string>();
      if (webhookUrl) {
        const response = await fetch(webhookUrl);
        if (!response.ok) {
          console.warn('Failed to fetch clients from webhook for user mapping.');
        } else {
          const responseData = await response.json();
          if (Array.isArray(responseData) && responseData.length > 0 && Array.isArray(responseData[0].data)) {
            clientsMap = new Map(responseData[0].data.map((c: any): [string, string] => [c.id, c.name]));
          }
        }
      }

      // Add client_name to each user
      const combinedUsersWithClients: UserProfile[] = usersData.map((user: any) => ({
        ...user,
        client_name: user.client_id ? clientsMap.get(user.client_id) || 'Cliente não encontrado' : 'N/A',
      }));

      setUsers(combinedUsersWithClients);
    } catch (error: any) {
      console.error('Error fetching users:', error);
      showError(`Erro ao carregar usuários: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleAddUserSuccess = () => {
    setIsAddModalOpen(false);
    fetchUsers(); // Refresh the list
  };

  const handleEditUser = (user: UserProfile) => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  const handleEditUserSuccess = () => {
    setIsEditModalOpen(false);
    setSelectedUser(null);
    fetchUsers(); // Refresh the list
  };

  const handleDeleteUser = async (userId: string) => {
    if (window.confirm('Tem certeza que deseja deletar este usuário? Esta ação é irreversível.')) {
      try {
        const { error } = await supabase.auth.admin.deleteUser(userId);
        if (error) throw error;
        showSuccess('Usuário deletado com sucesso!');
        fetchUsers();
      } catch (error: any) {
        console.error('Error deleting user:', error);
        showError(`Erro ao deletar usuário: ${error.message || 'Erro desconhecido'}`);
      }
    }
  };

  const filteredUsers = users.filter(user =>
    (user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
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
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
              <PlusCircle className="h-5 w-5" />
              Adicionar Usuário
            </Button>
          </DialogTrigger>
          {isAddModalOpen && (
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto p-6">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-blue-700">Cadastrar Novo Usuário</DialogTitle>
              </DialogHeader>
              <UserRegistrationForm
                onSuccess={handleAddUserSuccess}
                onCancel={() => setIsAddModalOpen(false)}
              />
            </DialogContent>
          )}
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
              <TableHead>Status</TableHead> {/* New TableHead for Status */}
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">Carregando...</TableCell>
              </TableRow>
            ) : filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">Nenhum usuário encontrado.</TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.email}</TableCell>
                  <TableCell>{user.first_name} {user.last_name}</TableCell>
                  <TableCell>{user.role === 'admin' ? 'Administrador' : 'Usuário Comum'}</TableCell>
                  <TableCell>{user.client_name}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      user.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {user.is_active ? 'Ativo' : 'Inativo'}
                    </span>
                  </TableCell> {/* Display Status */}
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleEditUser(user)} className="mr-2">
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

      {/* Edit User Dialog */}
      {selectedUser && (
        <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-blue-700">Editar Usuário</DialogTitle>
            </DialogHeader>
            <UserEditForm
              userId={selectedUser.id}
              initialData={selectedUser}
              onSuccess={handleEditUserSuccess}
              onCancel={() => setIsEditModalOpen(false)}
            />
          </DialogContent>
        </Dialog>
      )}
    </AdminLayout>
  );
};

export default AdminUsersPage;