/// <reference lib="deno.ns" />
import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const payload = await req.json()
    console.log("Edge Function 'update-user': Payload recebido:", payload);

    const { userId, email, password, first_name, last_name, role, client_id, is_active } = payload

    if (!userId) {
      return new Response(JSON.stringify({ error: 'User ID is required.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      })
    }

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // 1. Update user in Supabase Auth
    const authUpdates: { email?: string; password?: string; data?: { first_name?: string; last_name?: string } } = {}
    if (email) authUpdates.email = email
    if (password) authUpdates.password = password
    authUpdates.data = { first_name, last_name }

    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.updateUserById(
      userId,
      authUpdates
    )

    if (authError) {
      console.error("Edge Function 'update-user': Erro ao atualizar usuário no Auth:", authError);
      throw authError
    }
    console.log("Edge Function 'update-user': Usuário Auth atualizado:", authData.user?.id);


    // Determine client_id to send to Supabase: null if "none", otherwise the provided ID
    const clientIdForDb = client_id === "none" ? null : client_id;

    // 2. Update the user's profile in the public.profiles table
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .update({
        first_name: first_name,
        last_name: last_name,
        role: role,
        client_id: clientIdForDb,
        is_active: is_active,
      })
      .eq('id', userId)

    if (profileError) {
      console.error("Edge Function 'update-user': Erro ao atualizar perfil:", profileError);
      throw profileError
    }
    console.log("Edge Function 'update-user': Perfil atualizado para userId:", userId);


    return new Response(JSON.stringify({ message: 'User updated successfully', user: authData.user }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    console.error("Edge Function 'update-user': Erro geral:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})