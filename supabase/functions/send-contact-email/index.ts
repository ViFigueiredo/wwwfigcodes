// @ts-nocheck
import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { Resend } from 'https://esm.sh/resend@2.1.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { name, email, message, personType } = await req.json()

    if (!name || !email || !message || !personType) {
      return new Response(JSON.stringify({ error: 'Missing required fields.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      })
    }

    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    if (!resendApiKey) {
      return new Response(JSON.stringify({ error: 'RESEND_API_KEY not configured.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      })
    }

    const resend = new Resend(resendApiKey)

    const { data, error } = await resend.emails.send({
      from: 'Figcodes Contato <onboarding@resend.dev>', // Replace with your verified sender email
      to: 'figcodes@outlook.com.br', // Replace with your recipient email
      subject: `Nova Mensagem de Contato - ${name} (${personType === 'pf' ? 'Pessoa Física' : 'Pessoa Jurídica'})`,
      html: `
        <p>Você recebeu uma nova mensagem do formulário de contato do site:</p>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Tipo de Pessoa:</strong> ${personType === 'pf' ? 'Pessoa Física' : 'Pessoa Jurídica'}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${message}</p>
      `,
    })

    if (error) {
      console.error("Resend Error:", error)
      throw new Error(error.message)
    }

    return new Response(JSON.stringify({ message: 'Email sent successfully', data }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    console.error("Edge Function 'send-contact-email': General Error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})