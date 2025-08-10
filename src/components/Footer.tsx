"use client";

import React from 'react';
import { Instagram, Linkedin, Youtube, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const phoneNumber = "558182180172"; // Seu número de WhatsApp
  const emailAddress = "contato@figcodes.com.br"; // Seu endereço de e-mail

  return (
    <footer className="bg-gray-800 text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Coluna 1: Logo e Descrição */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <img src="/figcodes-logo-white.svg" alt="Figcodes Logo" className="h-12 mb-4" />
          <p className="text-gray-300 max-w-xs">
            Soluções inteligentes em tecnologia, automação e comunicação digital para impulsionar seu negócio.
          </p>
        </div>

        {/* Coluna 2: Links Rápidos */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4 text-blue-400">Links Rápidos</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Início</Link></li>
            <li><Link to="/#services-section" className="text-gray-300 hover:text-white transition-colors">Serviços</Link></li>
            <li><Link to="/#pricing-section" className="text-gray-300 hover:text-white transition-colors">Planos</Link></li>
            <li><Link to="/#contact-section" className="text-gray-300 hover:text-white transition-colors">Contato</Link></li>
            <li><Link to="/whatsupleads" className="text-gray-300 hover:text-white transition-colors">WhatsUpLeads</Link></li>
          </ul>
        </div>

        {/* Coluna 3: Contato e Redes Sociais */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4 text-blue-400">Contato</h3>
          <ul className="space-y-2 mb-6">
            <li className="flex items-center justify-center md:justify-start text-gray-300">
              <Phone size={20} className="mr-2 text-blue-400" />
              <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                +55 81 8218-0172
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start text-gray-300">
              <Mail size={20} className="mr-2 text-blue-400" />
              <a href={`mailto:${emailAddress}`} className="hover:text-white transition-colors">
                {emailAddress}
              </a>
            </li>
          </ul>
          <h3 className="text-xl font-semibold mb-4 text-blue-400">Siga-nos</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            {/* Removed Facebook link */}
            <a href="https://instagram.com/figcodes" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-pink-500 transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://www.linkedin.com/company/figcodes" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-600 transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="https://www.youtube.com/@figcodes" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-red-600 transition-colors">
              <Youtube size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
        <p>&copy; {currentYear} Figcodes. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;