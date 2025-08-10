"use client";

import React from 'react';

const TermsOfService: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Termos de Serviço</h1>
        <div className="prose max-w-none text-gray-700">
          <p>Bem-vindo ao www.figcodes.tech. Ao acessar ou usar nosso Site, você concorda em cumprir e estar vinculado aos seguintes termos e condições de uso (os "Termos de Serviço"). Por favor, leia estes Termos de Serviço cuidadosamente antes de usar o Site.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Aceitação dos Termos</h2>
          <p>Ao acessar e usar o Site, você reconhece que leu, entendeu e concorda em estar vinculado a estes Termos de Serviço, bem como à nossa Política de Privacidade.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Uso do Site</h2>
          <p>Você concorda em usar o Site apenas para fins lícitos e de forma que não infrinja os direitos de, restrinja ou iniba o uso e o desfrute do Site por qualquer terceiro.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Propriedade Intelectual</h2>
          <p>Todo o conteúdo presente no Site, incluindo textos, gráficos, logotipos, ícones, imagens, clipes de áudio, downloads digitais, compilações de dados e software, é propriedade da Figcodes ou de seus fornecedores de conteúdo e é protegido pelas leis de direitos autorais internacionais.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Limitação de Responsabilidade</h2>
          <p>A Figcodes não será responsável por quaisquer danos diretos, indiretos, incidentais, especiais, consequenciais ou exemplares, incluindo, mas não se limitando a, danos por perda de lucros, boa vontade, uso, dados ou outras perdas intangíveis (mesmo que a Figcodes tenha sido avisada da possibilidade de tais danos), resultantes de:</p>
          <ul>
            <li>o uso ou a incapacidade de usar o Site;</li>
            <li>acesso não autorizado ou alteração de suas transmissões ou dados;</li>
            <li>declarações ou conduta de qualquer terceiro no Site; ou</li>
            <li>qualquer outro assunto relacionado ao Site.</li>
          </ul>
          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Alterações nos Termos de Serviço</h2>
          <p>Reservamo-nos o direito de modificar estes Termos de Serviço a qualquer momento. Quaisquer alterações entrarão em vigor imediatamente após a publicação no Site. Seu uso continuado do Site após a publicação de alterações constitui sua aceitação de tais alterações.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Lei Aplicável</h2>
          <p>Estes Termos de Serviço serão regidos e interpretados de acordo com as leis do Brasil, sem considerar seus princípios de conflito de leis.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Contato</h2>
          <p>Se você tiver alguma dúvida sobre estes Termos de Serviço, entre em contato conosco em contato@figcodes.tech.</p>
        </div>
      </div>
    </section>
  );
};

export default TermsOfService;