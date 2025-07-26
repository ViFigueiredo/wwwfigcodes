"use client";

import React from 'react';
import Layout from "@/components/Layout";

const TermsOfUsePage: React.FC = () => {
  return (
    <Layout>
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8 text-blue-700 text-center">Termos de Uso</h1>
        <div className="prose max-w-none text-gray-700">
          <p className="mb-4">Bem-vindo aos Termos de Uso da Figcodes. Ao acessar ou usar nossos serviços, você concorda em cumprir e estar vinculado aos seguintes termos e condições. Por favor, leia-os atentamente.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">1. Aceitação dos Termos</h2>
          <p className="mb-4">Ao utilizar os serviços da Figcodes, você reconhece que leu, entendeu e concorda em estar vinculado a estes Termos de Uso, bem como à nossa Política de Privacidade. Se você não concorda com qualquer parte destes termos, não utilize nossos serviços.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">2. Alterações nos Termos</h2>
          <p className="mb-4">A Figcodes reserva-se o direito de modificar ou revisar estes Termos de Uso a qualquer momento, a seu exclusivo critério. Quaisquer alterações entrarão em vigor imediatamente após a publicação dos termos revisados em nosso site. Seu uso continuado dos serviços após a publicação de quaisquer alterações constitui sua aceitação dessas alterações.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">3. Uso dos Serviços</h2>
          <ul className="list-disc list-inside mb-4 space-y-2">
            <li>Você concorda em usar os serviços da Figcodes apenas para fins lícitos e de acordo com estes Termos de Uso.</li>
            <li>Você não deve usar nossos serviços de qualquer forma que possa danificar, desabilitar, sobrecarregar ou prejudicar o site ou interferir no uso e aproveitamento de qualquer outra parte.</li>
            <li>É proibido tentar obter acesso não autorizado a qualquer parte dos serviços, outras contas, sistemas de computador ou redes conectadas aos serviços através de hacking, mineração de senhas ou quaisquer outros meios.</li>
          </ul>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">4. Propriedade Intelectual</h2>
          <p className="mb-4">Todo o conteúdo e materiais disponíveis nos serviços da Figcodes, incluindo, mas não se limitando a textos, gráficos, logotipos, ícones, imagens, clipes de áudio, downloads digitais, compilações de dados e software, são propriedade da Figcodes ou de seus licenciadores e são protegidos por leis de direitos autorais, marcas registradas e outras leis de propriedade intelectual.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">5. Limitação de Responsabilidade</h2>
          <p className="mb-4">Em nenhuma circunstância a Figcodes, seus diretores, funcionários ou agentes serão responsáveis por quaisquer danos diretos, indiretos, incidentais, especiais, consequenciais ou punitivos, incluindo, mas não se limitando a, perda de lucros, dados, uso, boa vontade ou outras perdas intangíveis, resultantes de (i) seu acesso ou uso ou incapacidade de acessar ou usar os serviços; (ii) qualquer conduta ou conteúdo de terceiros nos serviços; (iii) qualquer conteúdo obtido dos serviços; e (iv) acesso não autorizado, uso ou alteração de suas transmissões ou conteúdo, seja com base em garantia, contrato, delito (incluindo negligência) ou qualquer outra teoria legal, quer tenhamos sido informados ou não da possibilidade de tais danos.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">6. Indenização</h2>
          <p className="mb-4">Você concorda em defender, indenizar e isentar a Figcodes e seus licenciadores e seus funcionários, contratados, agentes, diretores e diretores de e contra todas e quaisquer reivindicações, danos, obrigações, perdas, responsabilidades, custos ou dívidas e despesas (incluindo, mas não se limitando a honorários advocatícios), resultantes de (a) seu uso e acesso aos serviços, por você ou qualquer pessoa usando sua conta e senha; (b) uma violação destes Termos; ou (c) conteúdo postado nos serviços.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">7. Lei Aplicável</h2>
          <p className="mb-4">Estes Termos serão regidos e interpretados de acordo com as leis do Brasil, sem levar em conta seus conflitos de disposições legais.</p>

          <h2 className="text-2xl font-semibold mb-4 text-blue-600">8. Contato</h2>
          <p className="mb-4">Se você tiver alguma dúvida sobre estes Termos de Uso, entre em contato conosco através do nosso formulário de contato ou e-mail.</p>
        </div>
      </section>
    </Layout>
  );
};

export default TermsOfUsePage;