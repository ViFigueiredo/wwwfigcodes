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
    const { email, password, first_name, last_name, role, asaasClientId, clientData } = payload

    if (!email || !password || !first_name || !last_name || !role) {
      return new Response(JSON.stringify({ error: 'Missing required user fields.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      })
    }

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // 1. Create user in Supabase Auth
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: email,
      password: password,
      email_confirm: true, // Auto-confirm user
      user_metadata: {
        first_name: first_name,
        last_name: last_name,
      },
    })

    if (authError) throw authError
    const user = authData.user
    if (!user) throw new Error("User not created in Auth.")

    let localClientId = null;

    // 2. Handle client linking
    if (asaasClientId && asaasClientId !== "none") {
      // Check if client already exists locally
      const { data: existingClient, error: findError } = await supabaseAdmin
        .from('clients')
        .select('id')
        .eq('asaas_customer_id', asaasClientId)
        .single();

      if (findError && findError.code !== 'PGRST116') { // Ignore 'not found' error
        throw findError;
      }

      if (existingClient) {
        localClientId = existingClient.id;
      } else {
        // Create new client locally if it doesn't exist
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

    // 3. Update the profile created by the trigger
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .update({
        role: role,
        client_id: localClientId,
        first_name: first_name,
        last_name: last_name,
      })
      .eq('id', user.id);

    if (profileError) throw profileError;

    return new Response(JSON.stringify({ message: 'User created successfully', user }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    console.error("Edge Function 'create-user': Erro geral:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})