"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link, useLocation, useNavigate } from 'react-router-dom';
// Removed useSession import as it's no longer needed

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const location = useLocation();
  const navigate = useNavigate();
  // Removed session from context as it's no longer needed

  const handleNavLinkClick = (path: string, sectionId?: string) => {
    setIsMenuOpen(false); // Close menu on click for mobile

    if (sectionId && location.pathname === path) {
      // If on the same page and sectionId exists, scroll to it
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If navigating to a different page or no specific section, just navigate
      navigate(sectionId ? `${path}#${sectionId}` : path);
    }
  };

  const navLinks = [
    { name: "Início", path: "/", sectionId: "hero-section" },
    { name: "Serviços", path: "/", sectionId: "services-section" }, // Updated sectionId
    { name: "WhatsUpLeads", path: "/whatsupleads", sectionId: "whatsupleads-intro-section" },
    { name: "Sobre Nós", path: "/", sectionId: "ceo-section" },
    { name: "Fale Conosco", path: "/", sectionId: "contact-form" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src="/figcodes.png" alt="Figcodes Logo" className="h-16 w-auto" /> {/* Caminho e tamanho da logo ajustados */}
        </Link>

        {/* Desktop Menu */}
        {!isMobile && (
          <div className="flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavLinkClick(link.path, link.sectionId)}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-300"
              >
                {link.name}
              </button>
            ))}
            {/* Removed "Painel Admin" and "Área do Cliente" buttons */}
          </div>
        )}

        {/* Mobile Menu Button */}
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobile && (
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="flex flex-col items-center py-4 space-y-4 bg-gray-50 border-t border-gray-200">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavLinkClick(link.path, link.sectionId)}
                className="text-gray-700 hover:text-blue-600 font-medium w-full text-center py-2"
              >
                {link.name}
              </button>
            ))}
            {/* Removed "Painel Admin" and "Área do Cliente" buttons */}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;