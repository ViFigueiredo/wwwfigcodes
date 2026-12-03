"use client";

import React from 'react';

const TermsOfUsePage = () => {
  return (
    <div className="wrap max-w-3xl pb-20 pt-32">
      <h1 className="mb-6 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink">Termos de Uso</h1>
      <div className="space-y-6 text-[15px] leading-relaxed text-ink/70">
        <p className="text-sm text-ink/45">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">1. Aceitação dos Termos</h2>
          <p>
            Ao acessar e utilizar os serviços da <strong>Figcodes</strong> (CNPJ 59.682.924/0001-68), incluindo as plataformas WhatsUpLeads, Figchat e Portal S4A, você concorda integralmente com estes Termos de Uso. Se você não concordar com qualquer disposição, deve cessar imediatamente o uso dos serviços.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">2. Descrição dos Serviços</h2>
          <p>A Figcodes oferece as seguintes soluções tecnológicas:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>WhatsUpLeads:</strong> Hub de provider e disparador de mensagens de WhatsApp para comunicação empresarial automatizada</li>
            <li><strong>Figchat:</strong> Sistema de chatbot multiusuário para atendimento automatizado</li>
            <li><strong>Portal S4A:</strong> Portal de gestão e acompanhamento de serviços</li>
            <li><strong>Serviços de desenvolvimento:</strong> Criação de sites, landing pages, automações de processos e soluções de inteligência artificial</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">3. Política de Uso Aceitável</h2>

          <h3 className="mb-2 mt-6 font-semibold text-ink">3.1 Exigência de Opt-In Consentido</h3>
          <p className="font-semibold">
            O contratante é obrigado a possuir o consentimento prévio, explícito e documentado de cada destinatário antes de disparar qualquer mensagem por meio das plataformas da Figcodes. O envio de mensagens não solicitadas é estritamente proibido.
          </p>
          <p>
            O contratante deve manter registros comprovando o consentimento de cada destinatário, incluindo data, hora e meio pelo qual o consentimento foi obtido. A Figcodes poderá solicitar a apresentação desses registros a qualquer momento.
          </p>

          <h3 className="mb-2 mt-6 font-semibold text-ink">3.2 Conteúdo Proibido</h3>
          <p>É estritamente proibido o uso da plataforma para disseminação de:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Spam e mensagens em massa não autorizadas</li>
            <li>Phishing, golpes e tentativas de fraude</li>
            <li>Discursos de ódio, discriminação e assédio</li>
            <li>Conteúdo adulto não regulamentado</li>
            <li>Jogos de azar ilegais</li>
            <li>Qualquer atividade que viole as políticas do Google RBM, Meta/WhatsApp ou legislação aplicável</li>
            <li>Promoção de produtos ou serviços ilícitos</li>
          </ul>

          <h3 className="mb-2 mt-6 font-semibold text-ink">3.3 Mecanismo de Opt-Out</h3>
          <p>
            O contratante é obrigado a respeitar e processar imediatamente os comandos de descadastramento enviados pelos destinatários (ex: quando o destinatário responde "PARAR", "STOP", "SAIR" ou equivalente). A plataforma disponibiliza mecanismos automatizados para esse processamento, e o contratante deve garantir que nenhum contato que solicitou descadastramento continue recebendo mensagens.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">4. Responsabilidades</h2>

          <h3 className="mb-2 mt-6 font-semibold text-ink">4.1 Responsabilidade pelo Conteúdo</h3>
          <p>
            A responsabilidade civil e jurídica pelo teor das mensagens enviadas, pela legitimidade da base de dados de contatos e pelo cumprimento da legislação de proteção de dados é <strong>exclusivamente do contratante</strong>. A Figcodes e seus sub-processadores (incluindo Google, Meta e operadoras de telefonia) são isentos de responsabilidade por conteúdo gerado ou enviado pelo contratante.
          </p>

          <h3 className="mb-2 mt-6 font-semibold text-ink">4.2 Responsabilidade da Figcodes</h3>
          <p>A Figcodes se compromete a:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Manter a infraestrutura disponível e operacional conforme o SLA contratado</li>
            <li>Proteger os dados conforme a Política de Privacidade</li>
            <li>Fornecer suporte técnico durante o horário comercial</li>
            <li>Notificar o contratante sobre alterações significativas nos serviços</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">5. Propriedade Intelectual</h2>
          <p>
            Todo o código-fonte, APIs, marcas, logotipos, dashboards, interfaces, documentação e demais propriedades intelectuais da Figcodes são de propriedade exclusiva da empresa. Nenhuma disposição destes Termos concede ao contratante direitos de propriedade intelectual sobre os serviços da Figcodes.
          </p>
          <p>
            É proibido realizar engenharia reversa, descompilar, desmontar ou tentar extrair o código-fonte dos serviços, salvo quando permitido pela legislação aplicável.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">6. Pagamentos e Condições Comerciais</h2>
          <p>
            As condições de pagamento, preços e planos são definidos no momento da contratação e podem ser alterados mediante notificação prévia de 30 dias. O não pagamento nas condições acordadas poderá resultar na suspensão dos serviços.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">7. Rescisão e Suspensão de Conta</h2>

          <h3 className="mb-2 mt-6 font-semibold text-ink">7.1 Suspensão Imediata</h3>
          <p>
            A Figcodes reserva-se o direito de bloquear, suspender ou banir imediatamente e sem aviso prévio contas de clientes que:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Apresentem altos índices de denúncia de spam por parte dos destinatários</li>
            <li>Violem as regras de conformidade do Google RBM, Meta/WhatsApp ou destes Termos</li>
            <li>Utilizem a plataforma para atividades ilegais</li>
            <li>Comprometam a segurança ou integridade da infraestrutura</li>
          </ul>

          <h3 className="mb-2 mt-6 font-semibold text-ink">7.2 Rescisão pelo Contratante</h3>
          <p>
            O contratante pode rescindir o contrato a qualquer momento mediante solicitação formal. Os dados serão retidos conforme a Política de Privacidade e após o prazo de retenção serão eliminados de forma segura.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">8. Limitação de Responsabilidade</h2>
          <p>
            Em nenhuma circunstância a Figcodes será responsável por danos indiretos, incidentais, especiais, consequenciais ou punitivos, incluindo perda de lucros, dados ou oportunidades de negócio, decorrentes do uso ou da incapacidade de usar os serviços, mesmo que a Figcodes tenha sido notificada sobre a possibilidade de tais danos.
          </p>
          <p>
            A responsabilidade total da Figcodes perante o contratante, por qualquer motivo e independentemente da forma de ação, não excederá o valor pago pelo contratante nos 12 meses anteriores ao evento que deu origem à reclamação.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">9. Modificações dos Termos</h2>
          <p>
            A Figcodes pode revisar estes Termos de Uso a qualquer momento. Alterações significativas serão comunicadas com pelo menos 15 dias de antecedência. O uso continuado dos serviços após a publicação das alterações constitui aceitação dos novos termos.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">10. Lei Aplicável e Foro</h2>
          <p>
            Estes Termos de Uso são regidos e interpretados de acordo com as leis da República Federativa do Brasil. Quaisquer disputas decorrentes destes Termos serão resolvidas no foro da comarca de Pernambuco, Brasil, com renúncia expressa a qualquer outro, por mais privilegiado que seja.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">11. Contato</h2>
          <p>
            Para dúvidas, solicitações ou comunicações relacionadas a estes Termos:
          </p>
          <p>
            <strong>Figcodes</strong><br />
            E-mail: <a href="mailto:contato@figcodes.tech" className="text-signal underline underline-offset-2">contato@figcodes.tech</a><br />
            WhatsApp: (81) 98218-0172<br />
            Horário de atendimento: Segunda a Sexta, das 9h às 18h | Sábado, das 8h às 12h
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfUsePage;
