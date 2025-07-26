"use client";

import React from 'react';
import Layout from "@/components/Layout";

const PrivacyPolicyPage: React.FC = () => {
  return (
    <Layout>
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8 text-blue-700 text-center">Política de Privacidade</h1>
        <div className="prose max-w-none text-gray-700">
          <p className="mb-4">A Figcodes valoriza a sua privacidade. Esta Política de Privacidade descreve como coletamos, usamos e protegemos suas informações pessoais quando você utiliza nossos serviços.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">1. Informações que Coletamos</h2>
          <ul className="list-disc list-inside mb-4 space-y-2">
            <li><strong>Informações Pessoais:</strong> Podemos coletar informações como seu nome, endereço de e-mail, número de telefone e informações da empresa quando você preenche formulários em nosso site, se cadastra para nossos serviços ou se comunica conosco.</li>
            <li><strong>Dados de Uso:</strong> Coletamos automaticamente informações sobre como você acessa e usa nossos serviços, incluindo seu endereço IP, tipo de navegador, páginas visitadas, tempo gasto em páginas e outros dados de diagnóstico.</li>
            <li><strong>Cookies e Tecnologias Semelhantes:</strong> Utilizamos cookies e tecnologias de rastreamento semelhantes para monitorar a atividade em nosso serviço e armazenar certas informações.</li>
          </ul>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">2. Como Usamos Suas Informações</h2>
          <p className="mb-4">As informações coletadas são usadas para diversos propósitos:</p>
          <ul className="list-disc list-inside mb-4 space-y-2">
            <li>Para fornecer e manter nossos serviços.</li>
            <li>Para notificá-lo sobre alterações em nossos serviços.</li>
            <li>Para permitir que você participe de recursos interativos de nosso serviço quando você optar por fazê-lo.</li>
            <li>Para fornecer suporte ao cliente.</li>
            <li>Para monitorar o uso de nossos serviços.</li>
            <li>Para detectar, prevenir e resolver problemas técnicos.</li>
            <li>Para fornecer notícias, ofertas especiais e informações gerais sobre outros bens, serviços e eventos que oferecemos, a menos que você tenha optado por não receber tais informações.</li>
          </ul>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">3. Compartilhamento de Suas Informações</h2>
          <p className="mb-4">Não vendemos, trocamos ou alugamos suas informações de identificação pessoal a terceiros. Podemos compartilhar informações demográficas agregadas genéricas não vinculadas a qualquer informação de identificação pessoal sobre visitantes e usuários com nossos parceiros de negócios, afiliados confiáveis e anunciantes para os fins descritos acima.</p>
          <p className="mb-4">Podemos usar provedores de serviços terceirizados para nos ajudar a operar nossos negócios e o site ou administrar atividades em nosso nome, como o envio de newsletters ou pesquisas. Podemos compartilhar suas informações com esses terceiros para esses fins limitados, desde que você nos tenha dado sua permissão.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">4. Segurança dos Dados</h2>
          <p className="mb-4">A segurança de seus dados é importante para nós, mas lembre-se que nenhum método de transmissão pela Internet ou método de armazenamento eletrônico é 100% seguro. Embora nos esforcemos para usar meios comercialmente aceitáveis para proteger suas informações pessoais, não podemos garantir sua segurança absoluta.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">5. Seus Direitos de Proteção de Dados</h2>
          <p className="mb-4">Dependendo da sua localização, você pode ter certos direitos de proteção de dados. Estes incluem o direito de acessar, corrigir, atualizar ou solicitar a exclusão de suas informações pessoais. Para exercer esses direitos, entre em contato conosco.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">6. Links para Outros Sites</h2>
          <p className="mb-4">Nosso serviço pode conter links para outros sites que não são operados por nós. Se você clicar em um link de terceiros, será direcionado para o site desse terceiro. Aconselhamos vivamente que você revise a Política de Privacidade de cada site que visitar. Não temos controle e não assumimos responsabilidade pelo conteúdo, políticas de privacidade ou práticas de quaisquer sites ou serviços de terceiros.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">7. Alterações nesta Política de Privacidade</h2>
          <p className="mb-4">Podemos atualizar nossa Política de Privacidade de tempos em tempos. Notificaremos você sobre quaisquer alterações publicando a nova Política de Privacidade nesta página. Aconselhamos que você revise esta Política de Privacidade periodicamente para quaisquer alterações. As alterações a esta Política de Privacidade são efetivas quando são publicadas nesta página.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">8. Contato</h2>
          <p className="mb-4">Se você tiver alguma dúvida sobre esta Política de Privacidade, entre em contato conosco através do nosso formulário de contato ou e-mail.</p>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicyPage;