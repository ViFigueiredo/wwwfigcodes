import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * ATENÇÃO: `VITE_*` é resolvido em BUILD TIME pelo Vite.
 * Variáveis de runtime do Worker (vars/secrets do painel Cloudflare) NÃO entram
 * no bundle. Elas precisam existir no ambiente de build.
 */

import { missingPublicEnv } from '@/lib/public-env';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const missingSupabaseEnv = missingPublicEnv({
  VITE_SUPABASE_URL: supabaseUrl,
  VITE_SUPABASE_ANON_KEY: supabaseAnonKey,
});

export const supabaseConfigured = missingSupabaseEnv.length === 0;

// `createClient` lança com URL vazia, o que derruba a árvore React inteira
// (tela branca sem diagnóstico). Com placeholders o módulo carrega e o
// entrypoint pode renderizar um erro explicativo.
export const supabase: SupabaseClient = createClient(
  supabaseUrl || 'https://placeholder.invalid.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
);
