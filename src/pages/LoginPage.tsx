"use client";

import React from 'react';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '@/integrations/supabase/client';
// Removed Link import as it's no longer needed on this page

const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">Área do Cliente</h1>
        <Auth
          supabaseClient={supabase}
          providers={[]} // No third-party providers unless specified
          appearance={{
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  brand: 'hsl(217.2 91.2% 59.8%)', // Cor primária do seu tema (azul)
                  brandAccent: 'hsl(217.2 91.2% 50%)', // Um tom mais escuro para hover/active
                },
              },
            },
          }}
          theme="light"
          localization={{
            variables: {
              sign_in: {
                email_label: 'Seu Email',
                password_label: 'Sua Senha',
                email_input_placeholder: 'Digite seu email',
                password_input_placeholder: 'Digite sua senha',
                button_label: 'Entrar',
                social_provider_text: 'Entrar com {{provider}}',
                link_text: 'Já tem uma conta? Entrar',
              },
              sign_up: {
                email_label: 'Seu Email',
                password_label: 'Crie uma Senha',
                email_input_placeholder: 'Digite seu email',
                password_input_placeholder: 'Crie sua senha',
                button_label: 'Cadastrar',
                social_provider_text: 'Cadastrar com {{provider}}',
                link_text: '', // Removido o texto do link de cadastro
              },
              forgotten_password: {
                email_label: 'Seu Email',
                password_label: 'Sua Senha',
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
        {/* Removed the admin login link from here */}
      </div>
    </div>
  );
};

export default LoginPage;