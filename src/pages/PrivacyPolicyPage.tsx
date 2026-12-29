"use client";

import React from 'react';

const PrivacyPolicyPage = () => {
  return (
    <div className="wrap max-w-3xl pb-20 pt-32">
      <h1 className="mb-6 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink">Política de Privacidade</h1>
      <div className="space-y-6 text-[15px] leading-relaxed text-ink/70">
        <p className="text-sm text-ink/45">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">1. Identificação e Escopo</h2>
          <p>
            A <strong>Figcodes</strong> (CNPJ 59.682.924/0001-68), com sede em Pernambuco, Brasil, é a controladora dos dados pessoais tratados por meio desta plataforma. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos as informações dos usuários de nossos serviços, incluindo a plataforma WhatsUpLeads, o Figchat e o Portal S4A.
          </p>
          <p>
            Esta política está em conformidade com a <strong>Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)</strong> e, quando aplicável, com o Regulamento Geral sobre a Proteção de Dados da União Europeia (GDPR).
          </p>
          <p>
            <strong>Encarregado de Dados (DPO):</strong><br />
            E-mail: <a href="mailto:contato@figcodes.tech" className="text-signal underline underline-offset-2">contato@figcodes.tech</a><br />
            Telefone: (81) 98218-0172 (WhatsApp)
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">2. Coleta e Tratamento de Dados</h2>

          <h3 className="mb-2 mt-6 font-semibold text-ink">2.1 Dados Cadastrais</h3>
          <p>Coletamos os seguintes dados fornecidos diretamente pelo usuário:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Nome completo</li>
            <li>Endereço de e-mail</li>
            <li>Número de telefone</li>
            <li>Dados da empresa (razão social, CNPJ) — para Pessoa Jurídica</li>
          </ul>

          <h3 className="mb-2 mt-6 font-semibold text-ink">2.2 Dados de Tráfego de Mensageria</h3>
          <p>Por meio de nossas plataformas de comunicação automatizada, coletamos:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Números de telefone de remetentes e destinatários</li>
            <li>Logs de envio, status de entrega e leitura de mensagens</li>
            <li>Payloads de mensagens (metadados, não conteúdo em alguns casos)</li>
            <li>Dados de interação com chatbots e fluxos automatizados</li>
          </ul>

          <h3 className="mb-2 mt-6 font-semibold text-ink">2.3 Finalidade do Tratamento</h3>
          <p>Os dados são processados exclusivamente para:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Prestação dos serviços de comunicação automatizada e roteamento de mensagens</li>
            <li>Execução de campanhas de disparo de WhatsApp e RCS/SMS autorizadas</li>
            <li>Melhoria técnica e otimização da plataforma</li>
            <li>Cumprimento de obrigações legais e regulatórias</li>
            <li>Comunicações transacionais relacionadas ao serviço contratado</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">3. Compartilhamento de Dados com Terceiros</h2>

          <h3 className="mb-2 mt-6 font-semibold text-ink">3.1 Provedores de Infraestrutura</h3>
          <p>
            Para viabilizar a prestação dos serviços, os dados de mensagens e números de telefone podem ser compartilhados com parceiros de infraestrutura global, incluindo:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Google</strong> — por meio das APIs de Business Messages (RBM) e infraestrutura cloud</li>
            <li><strong>Operadoras de telefonia locais</strong> — para roteamento e entrega de mensagens RCS e SMS</li>
            <li><strong>Meta/WhatsApp</strong> — por meio da WhatsApp Business API para serviços de mensageria</li>
            <li><strong>Brevo</strong> — para envio de e-mails transacionais do formulário de contato (notificação ao time e confirmação ao titular)</li>
          </ul>
          <p>
            Todos os terceiros atuam como operadores de dados e estão vinculados por acordos de processamento de dados que garantem o mesmo nível de proteção exigido por esta política.
          </p>

          <h3 className="mb-2 mt-6 font-semibold text-ink">3.2 Proibição de Venda de Dados</h3>
          <p className="font-semibold">
            A Figcodes não vende, aluga nem comercializa listas de contatos, bases de dados ou o conteúdo das mensagens a terceiros para fins publicitários ou comerciais. Esta é uma compromisso absoluto e inegociável.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">4. Retenção de Dados</h2>
          <p>
            Os dados são retidos pelo período necessário para cumprir as finalidades descritas nesta política:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Dados cadastrais:</strong> mantidos durante a vigência do contrato de prestação de serviços e por até 5 anos após o encerramento, conforme obrigações legais</li>
            <li><strong>Logs de mensageria:</strong> retidos por até 6 meses para fins de suporte técnico e resolução de disputas</li>
            <li><strong>Dados de uso da plataforma:</strong> mantidos por até 12 meses para fins de melhoria do serviço</li>
            <li><strong>Dados exigidos por lei:</strong> retidos pelo prazo determinado pela legislação aplicável</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">5. Segurança da Informação</h2>
          <p>Adotamos medidas técnicas e organizacionais rigorosas para proteger os dados:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Criptografia em trânsito:</strong> todas as comunicações são protegidas por HTTPS/TLS</li>
            <li><strong>Criptografia em repouso:</strong> dados sensíveis armazenados com criptografia AES-256</li>
            <li><strong>Controle de acesso:</strong> políticas estritas de autenticação e autorização para servidores e bancos de dados</li>
            <li><strong>Firewalls e monitoramento:</strong> proteção perimetral e monitoramento contínuo de segurança</li>
            <li><strong>Backups seguros:</strong> cópias de segurança criptografadas em geolocalizações distintas</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">6. Direitos do Titular dos Dados</h2>
          <p>
            Conforme o Art. 18 da LGPD, você tem o direito de:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Confirmar a existência de tratamento dos seus dados</li>
            <li>Acessar seus dados pessoais</li>
            <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
            <li>Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos</li>
            <li>Solicitar a portabilidade dos dados a outro fornecedor de serviço</li>
            <li>Eliminar os dados pessoais tratados com o seu consentimento</li>
            <li>Obter informação sobre entidades públicas e privadas com as quais seus dados foram compartilhados</li>
            <li>Revogar o consentimento a qualquer momento</li>
          </ul>
          <p className="mt-4">
            Para exercer seus direitos, entre em contato pelo e-mail <a href="mailto:contato@figcodes.tech" className="text-signal underline underline-offset-2">contato@figcodes.tech</a>. Responderemos à sua solicitação em até 15 dias úteis.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">7. Cookies e Tecnologias de Rastreamento</h2>
          <p>
            Nosso site utiliza cookies e tecnologias similares. Os cookies são categorizados da seguinte forma:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li><strong>Essenciais:</strong> Necessários para o funcionamento básico do site (ex: estado de navegação, preferências de layout). Não podem ser desativados.</li>
            <li><strong>Analytics:</strong> Nos ajudam a entender como os visitantes interagem com o site, coletando dados anonimizados. Ativados apenas com o seu consentimento.</li>
            <li><strong>Marketing:</strong> Utilizados para personalizar anúncios e conteúdo de acordo com seus interesses. Ativados apenas com o seu consentimento.</li>
          </ul>
          <p className="mt-4">
            <strong>Código de indicação:</strong> quando você acessa o site por um link de indicação (com <code>?ref=</code>), guardamos no seu navegador, por até 30 dias, o código de quem indicou. Usamos esse código apenas para informar à Figcodes quem fez a indicação quando você nos contatar pelo formulário ou pelo WhatsApp. Ele não identifica você e não é usado para publicidade. Para apagá-lo, limpe os dados do site no seu navegador.
          </p>
          <p className="mt-4">
            Ao visitar nosso site, um banner de consentimento permite que você escolha quais categorias aceitar. Cookies não essenciais só são ativados após consentimento explícito, em conformidade com a LGPD. Você pode alterar suas preferências a qualquer momento.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">8. Alterações nesta Política</h2>
          <p>
            Esta Política de Privacidade pode ser atualizada periodicamente. Notificaremos sobre alterações significativas por meio de nossos canais de comunicação. Recomendamos que revise esta página regularmente.
          </p>
        </section>

        <section>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold text-ink">9. Contato</h2>
          <p>
            Para dúvidas, solicitações ou reclamações relacionadas à privacidade e proteção de dados:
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

export default PrivacyPolicyPage;
