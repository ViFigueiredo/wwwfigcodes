// @ts-nocheck
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': 'https://figcodes.tech', // 🔹 Troque para o domínio do seu site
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

    const smtpHost = Deno.env.get('SMTP_HOST'); // smtp.zoho.com
    const smtpPort = parseInt(Deno.env.get('SMTP_PORT') || '587'); // 587 (TLS) ou 465 (SSL)
    const smtpUsername = Deno.env.get('SMTP_USERNAME'); // contato@figcodes.tech
    const smtpPassword = Deno.env.get('SMTP_PASSWORD');
    const recipientEmail = 'contato@figcodes.tech'; // Para onde vai o e-mail

    if (!smtpHost || !smtpUsername || !smtpPassword) {
      throw new Error('SMTP credentials are not configured in environment variables.');
    }

    client = new SmtpClient();

    await client.connect({
      hostname: smtpHost,
      port: smtpPort,
      tls: smtpPort === 465, // SSL direto na 465, STARTTLS na 587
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
      from: smtpUsername, // Sempre o e-mail do Zoho
      to: recipientEmail, // Você recebe
      subject: `Nova Mensagem de Contato - ${name} (${personType === 'pf' ? 'PF' : 'PJ'})`,
      content: emailBody,
      headers: {
        'Reply-To': email, // Para responder direto ao cliente
      },
    });

    return new Response(JSON.stringify({ message: 'Email sent successfully!' }), {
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
