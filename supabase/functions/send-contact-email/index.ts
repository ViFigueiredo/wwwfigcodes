// @ts-nocheck
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { SmtpClient } from "https://deno.land/x/denomailer@1.0.2/mod.ts";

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
    const smtpPort = parseInt(Deno.env.get('SMTP_PORT') || '587');
    const smtpUsername = Deno.env.get('SMTP_USERNAME');
    const smtpPassword = Deno.env.get('SMTP_PASSWORD');
    const adminEmail = 'contato@figcodes.tech';

    // --- Debugging Logs ---
    console.log("--- Reading SMTP Configuration ---");
    console.log(`Host: ${smtpHost}`);
    console.log(`Port: ${smtpPort}`);
    console.log(`Username: ${smtpUsername}`);
    console.log("---------------------------------");

    if (!smtpHost || !smtpUsername || !smtpPassword) {
      console.error("SMTP environment variables are not fully configured.");
      throw new Error('SMTP credentials are not configured in environment variables.');
    }
    
    const fromEmail = smtpUsername;

    console.log(`Attempting to connect to SMTP server: ${smtpHost}:${smtpPort} with user ${smtpUsername}`);

    // --- Connect to SMTP Server ---
    client = new SmtpClient();
    await client.connect({
      hostname: smtpHost,
      port: smtpPort,
      username: smtpUsername,
      password: smtpPassword,
      // Denomailer uses useTls for STARTTLS
      useTls: true,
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
    if (client && client.isConnected()) {
      try {
        await client.close();
        console.log("SMTP connection closed.");
      } catch (closeError) {
        console.error("Error closing SMTP connection:", closeError);
      }
    }
  }
});