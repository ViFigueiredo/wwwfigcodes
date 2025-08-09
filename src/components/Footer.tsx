"use client";

import React from 'react';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <img src="/logo-white.png" alt="Figcodes Logo" className="h-12 mb-4" />
          <p className="text-gray-300 mb-4">
            Impulsionando seu sucesso com soluções personalizadas em tecnologia, automação e comunicação digital.
          </p>
          <div className="flex space-x-4">
            <a href="https://facebook.com/figcodes" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-500 transition-colors">
              <Facebook size={24} />
            </a>
            <a href="https://instagram.com/figcodes" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-pink-500 transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://linkedin.com/company/figcodes" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-400 transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4">Links Rápidos</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Início</Link></li>
            <li><Link to="/#services-section" className="text-gray-300 hover:text-white transition-colors">Serviços</Link></li>
            <li><Link to="/whatsupleads" className="text-gray-300 hover:text-white transition-colors">WhatsUpLeads</Link></li>
            <li><Link to="/#ceo-section" className="text-gray-300 hover:text-white transition-colors">Sobre Nós</Link></li>
            <li><Link to="/#contact-form" className="text-gray-300 hover:text-white transition-colors">Fale Conosco</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4">Contato</h3>
          <p className="text-gray-300 mb-2">Email: contato@figcodes.com</p>
          <p className="text-gray-300 mb-2">Telefone: (11) 99999-9999</p>
          <p className="text-gray-300">Endereço: São Paulo, SP, Brasil</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} Figcodes. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;