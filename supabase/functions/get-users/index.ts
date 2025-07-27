// @ts-nocheck
import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0'

interface Profile {
  id: string;
  first_name: string | null;
  last_name: string | null;
  role: 'admin' | 'user';
  client_id: string | null; // This is the local client UUID
  is_active: boolean;
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { data: authUsersData, error: authError } = await supabaseAdmin.auth.admin.listUsers()
    if (authError) throw authError

    const { data: profiles, error: profilesError } = await supabaseAdmin
      .from('profiles')
      .select('id, first_name, last_name, role, client_id, is_active')
      .returns<Profile[]>()

    if (profilesError) throw profilesError
    if (!profiles) throw new Error("Profiles data is null")

    const { data: clientsData, error: clientsError } = await supabaseAdmin
      .from('clients')
      .select('id, name, asaas_customer_id');

    if (clientsError) throw clientsError;

    const clientsMap = new Map<string, { name: string, asaas_customer_id: string }>();
    if (clientsData) {
      clientsData.forEach(client => {
        clientsMap.set(client.id, { name: client.name, asaas_customer_id: client.asaas_customer_id });
      });
    }

    const profilesMap = new Map<string, Profile>(profiles.map((p: Profile) => [p.id, p]))

    const combinedUsers = authUsersData.users.map(user => {
      const profile = profilesMap.get(user.id)
      const clientInfo = profile?.client_id ? clientsMap.get(profile.client_id) : null;

      return {
        id: user.id,
        email: user.email,
        first_name: profile?.first_name || user.user_metadata?.first_name || null,
        last_name: profile?.last_name || user.user_metadata?.last_name || null,
        role: profile?.role || 'user',
        client_id: profile?.client_id || null, // local client UUID
        asaas_customer_id: clientInfo?.asaas_customer_id || null, // asaas client ID
        client_name: clientInfo?.name || 'N/A',
        is_active: profile?.is_active ?? true,
      }
    })

    return new Response(JSON.stringify(combinedUsers), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    console.error("Edge Function 'get-users': Erro geral:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})