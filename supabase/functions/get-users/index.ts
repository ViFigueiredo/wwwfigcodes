/// <reference lib="deno.ns" />
import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0'

// Define an interface for the profile data for type safety
interface Profile {
  id: string;
  first_name: string | null;
  last_name: string | null;
  role: 'admin' | 'user';
  client_id: string | null;
  is_active: boolean; // Added is_active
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
    // Create a Supabase client with the service role key to perform admin actions
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Fetch all auth users
    const { data: authUsersData, error: authError } = await supabaseAdmin.auth.admin.listUsers()
    if (authError) throw authError

    // Fetch all profiles and type the response
    const { data: profiles, error: profilesError } = await supabaseAdmin
      .from('profiles')
      .select('id, first_name, last_name, role, client_id, is_active') // Select is_active
      .returns<Profile[]>() // Explicitly type the response from Supabase

    if (profilesError) throw profilesError
    if (!profiles) throw new Error("Profiles data is null")

    // Create a map of profiles by user ID for easy lookup, explicitly typing the map
    const profilesMap = new Map<string, Profile>(profiles.map((p: Profile) => [p.id, p]))

    // Combine auth user data with profile data
    const combinedUsers = authUsersData.users.map(user => {
      const profile = profilesMap.get(user.id) // profile is now correctly typed as Profile | undefined
      return {
        id: user.id,
        email: user.email,
        first_name: profile?.first_name || null,
        last_name: profile?.last_name || null,
        role: profile?.role || 'user',
        client_id: profile?.client_id || null,
        is_active: profile?.is_active ?? true, // Default to true if not found
      }
    })

    return new Response(JSON.stringify(combinedUsers), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})