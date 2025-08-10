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
    const smtpUsername = Deno.env.get('SMTP_USERNAME');
    const smtpPassword = Deno.env.get('SMTP_PASSWORD');
    const adminEmail = 'contato@figcodes.tech';

    if (!smtpHost || !smtpUsername || !smtpPassword) {
      console.error("SMTP environment variables are not fully configured.");
      throw new Error('SMTP credentials are not configured in environment variables.');
    }
    
    // Use the authenticated user as the "from" address to comply with SMTP security policies.
    const fromEmail = smtpUsername;

    console.log(`Attempting to connect to SMTP server: ${smtpHost}:${smtpPort} with user ${smtpUsername}`);

    // --- Connect to SMTP Server ---
    client = new SmtpClient();
    await client.connect({
      hostname: smtpHost,
      port: smtpPort,
      tls: smtpPort === 465,
      username: smtpUsername,
      password: smtpPassword,
    });

    console.log("SMTP connection successful.");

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
        // When admin replies, it goes to the customer's email.
        'Reply-To': email,
      },
    });

    console.log(`Admin notification sent to ${adminEmail}`);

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
      from: fromEmail,
      to: email,
      subject: 'Recebemos sua mensagem - Figcodes',
      content: customerEmailBody,
      headers: {
        // When customer replies, it goes to the admin contact email.
        'Reply-To': adminEmail,
      }
    });

    console.log(`Confirmation email sent to ${email}`);

    return new Response(JSON.stringify({ message: 'Emails sent successfully!' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });

  } catch (error) {
    console.error("Erro detalhado no envio de e-mail:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  } finally {
    if (client) {
      try {
        await client.close();
        console.log("SMTP connection closed.");
      } catch (closeError) {
        console.error("Error closing SMTP connection:", closeError);
      }
    }
  }
});