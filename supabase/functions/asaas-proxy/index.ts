/// <reference lib="deno.ns" />
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight request
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const asaasAccessToken = Deno.env.get('ASAAS_ACCESS_TOKEN');
    const asaasApiUrl = 'https://api-sandbox.asaas.com/v3/customers'; // Hardcoding for customers endpoint

    if (!asaasAccessToken) {
      return new Response(JSON.stringify({ error: 'ASAAS_ACCESS_TOKEN not set in environment variables.' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const response = await fetch(asaasApiUrl, {
      method: 'GET',
      headers: {
        'accept': 'application/json',
        'access_token': asaasAccessToken,
      },
    });

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in Asaas proxy function:', error);
    return new Response(JSON.stringify({ error: error.message || 'Internal Server Error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});