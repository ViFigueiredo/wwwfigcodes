// @ts-nocheck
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
    const { userId, email, password, first_name, last_name, role, is_active, asaasClientId, clientData } = payload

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
    const authUpdates: { email?: string; password?: string; user_metadata?: { first_name?: string; last_name?: string } } = {}
    if (email) authUpdates.email = email
    if (password) authUpdates.password = password
    authUpdates.user_metadata = { first_name, last_name }

    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.updateUserById(
      userId,
      authUpdates
    )

    if (authError) throw authError

    let localClientId = null;

    // 2. Handle client linking
    if (asaasClientId && asaasClientId !== "none") {
      const { data: existingClient, error: findError } = await supabaseAdmin
        .from('clients')
        .select('id')
        .eq('asaas_customer_id', asaasClientId)
        .single();

      if (findError && findError.code !== 'PGRST116') {
        throw findError;
      }

      if (existingClient) {
        localClientId = existingClient.id;
      } else {
        const { data: newClient, error: createError } = await supabaseAdmin
          .from('clients')
          .insert({
            name: clientData.name,
            email: clientData.email,
            document: clientData.cpfCnpj,
            phone: clientData.phone,
            asaas_customer_id: asaasClientId,
            type: clientData.cpfCnpj && clientData.cpfCnpj.length > 14 ? 'pj' : 'pf',
          })
          .select('id')
          .single();
        
        if (createError) throw createError;
        localClientId = newClient.id;
      }
    }

    // 3. Update the user's profile in the public.profiles table
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .update({
        first_name: first_name,
        last_name: last_name,
        role: role,
        client_id: localClientId,
        is_active: is_active,
      })
      .eq('id', userId)

    if (profileError) throw profileError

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