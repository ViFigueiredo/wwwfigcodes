"use client";

import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Política de Privacidade</h1>
        <div className="prose max-w-none text-gray-700">
          <p>Esta Política de Privacidade descreve como suas informações pessoais são coletadas, usadas e compartilhadas quando você visita ou faz uma compra em www.figcodes.tech (o "Site").</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Informações Pessoais que Coletamos</h2>
          <p>Quando você visita o Site, coletamos automaticamente certas informações sobre seu dispositivo, incluindo informações sobre seu navegador da web, endereço IP, fuso horário e alguns dos cookies que estão instalados em seu dispositivo.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Como Usamos Suas Informações Pessoais</h2>
          <p>Usamos as Informações do Dispositivo que coletamos para nos ajudar a rastrear possíveis riscos e fraudes (em particular, seu endereço IP) e, de forma mais geral, para melhorar e otimizar nosso Site (por exemplo, gerando análises sobre como nossos clientes navegam e interagem com o Site, e para avaliar o sucesso de nossas campanhas de marketing e publicidade).</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Compartilhando Suas Informações Pessoais</h2>
          <p>Não compartilhamos suas informações pessoais com terceiros, exceto conforme necessário para fornecer nossos serviços ou conforme exigido por lei.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Seus Direitos</h2>
          <p>Se você é um residente europeu, tem o direito de acessar as informações pessoais que mantemos sobre você e de solicitar que suas informações pessoais sejam corrigidas, atualizadas ou excluídas. Se você gostaria de exercer este direito, entre em contato conosco através das informações de contato abaixo.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Alterações</h2>
          <p>Podemos atualizar esta política de privacidade de tempos em tempos para refletir, por exemplo, mudanças em nossas práticas ou por outras razões operacionais, legais ou regulatórias.</p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Contato</h2>
          <p>Para mais informações sobre nossas práticas de privacidade, se tiver dúvidas ou se quiser fazer uma reclamação, entre em contato conosco por e-mail em contato@figcodes.tech.</p>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;