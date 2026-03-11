import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PortalS4APage = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para Home
        </Link>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-8 md:p-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Portal S4A</h1>
            <p className="text-xl text-gray-600 mb-8">
              Sistema completo de gerenciamento empresarial para otimizar seus processos internos.
            </p>
            
            <div className="prose max-w-none text-gray-600">
              <p className="mb-4">
                O Portal S4A oferece uma visão 360º do seu negócio, integrando vendas, financeiro, 
                estoque e recursos humanos em uma plataforma intuitiva e segura.
              </p>
              <ul className="list-disc pl-5 mb-8 space-y-2">
                <li>Gestão financeira completa</li>
                <li>Controle de estoque em tempo real</li>
                <li>Módulo de RH e Departamento Pessoal</li>
                <li>Dashboards gerenciais avançados</li>
              </ul>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 h-auto">
                Conhecer Mais
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalS4APage;
