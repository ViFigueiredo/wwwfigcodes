"use client";

import React from 'react';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '@/integrations/supabase/client';
import { Link } from 'react-router-dom';

const AdminLoginPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">Login Administrativo</h1>
        <Auth
          supabaseClient={supabase}
          providers={[]}
          appearance={{
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  brand: 'hsl(217.2 91.2% 59.8%)',
                  brandAccent: 'hsl(217.2 91.2% 50%)',
                },
              },
            },
          }}
          theme="light"
          localization={{
            variables: {
              sign_in: {
                email_label: 'Email do Administrador',
                password_label: 'Senha do Administrador',
                email_input_placeholder: 'Digite seu email de admin',
                password_input_placeholder: 'Digite sua senha de admin',
                button_label: 'Entrar como Admin',
                social_provider_text: 'Entrar com {{provider}}',
                link_text: 'Já tem uma conta? Entrar',
              },
              sign_up: {
                // Admins should not sign up via this page, so we can hide it or customize.
                // For now, let's keep it simple and rely on the default behavior,
                // but the SessionContextProvider will redirect non-admins.
                email_label: 'Email',
                password_label: 'Senha',
                email_input_placeholder: 'Digite seu email',
                password_input_placeholder: 'Crie sua senha',
                button_label: 'Cadastrar',
                social_provider_text: 'Cadastrar com {{provider}}',
                link_text: '', // Removido o texto do link de cadastro
              },
              forgotten_password: {
                email_label: 'Email',
                password_label: 'Senha',
                email_input_placeholder: 'Digite seu email para recuperação',
                button_label: 'Enviar instruções de recuperação',
                link_text: 'Esqueceu sua senha?',
              },
              update_password: {
                password_label: 'Nova Senha',
                password_input_placeholder: 'Digite sua nova senha',
                button_label: 'Atualizar Senha',
              },
            },
          }}
        />
        <div className="mt-4 text-center">
          <Link to="/login" className="text-blue-600 hover:underline text-sm">
            Voltar para Login Comum
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;