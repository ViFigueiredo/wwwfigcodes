// @ts-nocheck
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, message, personType } = await req.json();

    if (!name || !email || !message || !personType) {
      return new Response(JSON.stringify({ error: 'Missing required fields.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      });
    }

    const smtpHost = Deno.env.get('SMTP_HOST');
    const smtpPort = parseInt(Deno.env.get('SMTP_PORT') || '587'); // Default to 587 (TLS)
    const smtpUsername = Deno.env.get('SMTP_USERNAME');
    const smtpPassword = Deno.env.get('SMTP_PASSWORD');
    const recipientEmail = 'contato@figcodes.tech'; // Fixed recipient email

    if (!smtpHost || !smtpUsername || !smtpPassword) {
      throw new Error('SMTP credentials are not configured in Supabase secrets.');
    }

    const client = new SmtpClient();

    await client.connect({
      hostname: smtpHost,
      port: smtpPort,
      tls: smtpPort === 465 ? true : false, // Use TLS for port 587, SSL for 465
      username: smtpUsername,
      password: smtpPassword,
    });

    const emailBody = `
      Nova mensagem do formulário de contato do site:

      Nome: ${name}
      Email: ${email}
      Tipo de Pessoa: ${personType === 'pf' ? 'Pessoa Física' : 'Pessoa Jurídica'}
      Mensagem:
      ${message}
    `;

    await client.send({
      from: smtpUsername, // Sender must be the authenticated user
      to: recipientEmail,
      subject: `Nova Mensagem de Contato - ${name} (${personType === 'pf' ? 'PF' : 'PJ'})`,
      content: emailBody,
      headers: {
        'Reply-To': email, // Set Reply-To to the user's email
      },
    });

    await client.close();

    return new Response(JSON.stringify({ message: 'Email sent successfully!' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    console.error("Edge Function 'send-contact-email': Erro geral:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
});