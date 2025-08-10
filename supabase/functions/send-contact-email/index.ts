// @ts-nocheck
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  let client;
  try {
    const { name, email, message, personType } = await req.json();

    if (!name || !email || !message || !personType) {
      return new Response(JSON.stringify({ error: 'Missing required fields.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      });
    }

    // --- SMTP Configuration ---
    const smtpHost = Deno.env.get('SMTP_HOST');
    const smtpPort = parseInt(Deno.env.get('SMTP_PORT') || '465');
    const smtpUsername = Deno.env.get('SMTP_USERNAME'); // Auth user: vifigueiredo@figcodes.tech
    const smtpPassword = Deno.env.get('SMTP_PASSWORD');
    const fromEmail = 'contato@figcodes.tech'; // Desired "from" address
    const adminEmail = 'contato@figcodes.tech'; // Admin notification recipient

    if (!smtpHost || !smtpUsername || !smtpPassword) {
      throw new Error('SMTP credentials are not configured in environment variables.');
    }

    // --- Connect to SMTP Server ---
    client = new SmtpClient();
    await client.connect({
      hostname: smtpHost,
      port: smtpPort,
      tls: smtpPort === 465,
      username: smtpUsername,
      password: smtpPassword,
    });

    // --- 1. Send Notification Email to Admin ---
    const adminEmailBody = `
      Nova mensagem do formulário de contato do site:

      Nome: ${name}
      Email: ${email}
      Tipo de Pessoa: ${personType === 'pf' ? 'Pessoa Física' : 'Pessoa Jurídica'}
      Mensagem:
      ${message}
    `;

    await client.send({
      from: fromEmail,
      to: adminEmail,
      subject: `Nova Mensagem de Contato - ${name}`,
      content: adminEmailBody,
      headers: {
        'Reply-To': email, // Allows replying directly to the customer
      },
    });

    // --- 2. Send Confirmation Email to Customer ---
    const customerEmailBody = `
      Olá ${name},

      Obrigado por entrar em contato com a Figcodes!

      Recebemos sua mensagem e nossa equipe entrará em contato com você em breve.

      Resumo da sua mensagem:
      --------------------------------
      ${message}
      --------------------------------

      Atenciosamente,
      Equipe Figcodes
    `;

    await client.send({
      from: fromEmail, // As requested
      to: email,       // As requested
      subject: 'Recebemos sua mensagem - Figcodes',
      content: customerEmailBody,
    });

    return new Response(JSON.stringify({ message: 'Emails sent successfully!' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });

  } catch (error) {
    console.error("Erro no envio de e-mail:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  } finally {
    if (client) {
      try {
        await client.close();
      } catch (_) {}
    }
  }
});