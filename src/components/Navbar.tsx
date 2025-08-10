"use client";

import React, { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const navLinks = [
    { to: 'hero-section', label: 'Início' },
    { to: 'services-section', label: 'Serviços' },
    { to: 'testimonials-section', label: 'Depoimentos' },
    { to: 'contact-section', label: 'Contato' },
  ];

  const NavLinksComponent = ({ isMobile = false }) => (
    <>
      {navLinks.map((link) => (
        <ScrollLink
          key={link.to}
          to={link.to}
          spy={true}
          smooth={true}
          offset={-80}
          duration={500}
          className={`cursor-pointer ${isMobile ? 'block py-2 text-center' : ''} text-gray-700 hover:text-blue-600 transition-colors font-medium`}
          onClick={() => isMobile && setIsOpen(false)}
        >
          {link.label}
        </ScrollLink>
      ))}
      <RouterLink
        to="/whatsupleads"
        className={`cursor-pointer ${isMobile ? 'block py-2 text-center' : ''} text-gray-700 hover:text-blue-600 transition-colors font-medium`}
        onClick={() => isMobile && setIsOpen(false)}
      >
        WhatsUpLeads
      </RouterLink>
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <RouterLink to="/" className="flex items-center">
          <img src="/figcodes.png" alt="Figcodes Logo" className="h-16 w-auto" /> {/* Caminho e tamanho da logo ajustados */}
        </RouterLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {isHomePage ? <NavLinksComponent /> : (
            <>
              <RouterLink to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Início</RouterLink>
              <RouterLink to="/whatsupleads" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">WhatsUpLeads</RouterLink>
            </>
          )}
          <RouterLink to="/login">
            <Button>Área do Cliente</Button>
          </RouterLink>
        </div>

        {/* Mobile Nav Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white pb-4">
          <div className="flex flex-col items-center space-y-4">
            {isHomePage ? <NavLinksComponent isMobile={true} /> : (
              <>
                <RouterLink to="/" className="block py-2 text-center text-gray-700 hover:text-blue-600 transition-colors font-medium" onClick={() => setIsOpen(false)}>Início</RouterLink>
                <RouterLink to="/whatsupleads" className="block py-2 text-center text-gray-700 hover:text-blue-600 transition-colors font-medium" onClick={() => setIsOpen(false)}>WhatsUpLeads</RouterLink>
              </>
            )}
            <RouterLink to="/login" onClick={() => setIsOpen(false)}>
              <Button className="w-full">Área do Cliente</Button>
            </RouterLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;