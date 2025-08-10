// @ts-nocheck
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import nodemailer from "https://esm.sh/nodemailer";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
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
    const smtpPort = parseInt(Deno.env.get('SMTP_PORT') || '587');
    const smtpUsername = Deno.env.get('SMTP_USERNAME');
    const smtpPassword = Deno.env.get('SMTP_PASSWORD');
    const adminEmail = 'contato@figcodes.tech';

    if (!smtpHost || !smtpUsername || !smtpPassword) {
      throw new Error('SMTP credentials are not configured in environment variables.');
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465, // true for 465, false for other ports
      auth: {
        user: smtpUsername,
        pass: smtpPassword,
      },
    });

    // --- 1. Send Notification Email to Admin ---
    const adminMailOptions = {
      from: `"${name}" <${smtpUsername}>`,
      to: adminEmail,
      subject: `Nova Mensagem de Contato - ${name}`,
      text: `
        Nova mensagem do formulário de contato do site:
        Nome: ${name}
        Email: ${email}
        Tipo de Pessoa: ${personType === 'pf' ? 'Pessoa Física' : 'Pessoa Jurídica'}
        Mensagem:
        ${message}
      `,
      replyTo: email,
    };
    await transporter.sendMail(adminMailOptions);
    console.log(`Admin notification sent to ${adminEmail}`);

    // --- 2. Send Confirmation Email to Customer ---
    const customerMailOptions = {
      from: `"Figcodes" <${smtpUsername}>`,
      to: email,
      subject: 'Recebemos sua mensagem - Figcodes',
      text: `
        Olá ${name},
        Obrigado por entrar em contato com a Figcodes!
        Recebemos sua mensagem e nossa equipe entrará em contato com você em breve.
        Resumo da sua mensagem:
        --------------------------------
        ${message}
        --------------------------------
        Atenciosamente,
        Equipe Figcodes
      `,
      replyTo: adminEmail,
    };
    await transporter.sendMail(customerMailOptions);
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
  }
});