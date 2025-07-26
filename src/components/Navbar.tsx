"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSession } from '@/components/SessionContextProvider'; // Import useSession

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const { session } = useSession(); // Get session from context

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
    { name: "Serviços", path: "/", sectionId: "why-choose-us-section" },
    { name: "WhatsUpLeads", path: "/whatsupleads", sectionId: "whatsupleads-intro-section" },
    { name: "Sobre Nós", path: "/", sectionId: "ceo-section" },
    { name: "Fale Conosco", path: "/", sectionId: "contact-form" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src="/placeholder-logo.png" alt="Figcodes Logo" className="h-10 mr-3" /> {/* Placeholder for logo */}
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
            {session ? (
              <Button
                onClick={() => navigate("/admin/dashboard")} // Navigate to admin dashboard if logged in
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors duration-300"
              >
                Painel Admin
              </Button>
            ) : (
              <Button
                onClick={() => navigate("/login")} // Navigate to the login page
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors duration-300"
              >
                Área do Cliente
              </Button>
            )}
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
            {session ? (
              <Button
                onClick={() => navigate("/admin/dashboard")}
                className="w-3/4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors duration-300"
              >
                Painel Admin
              </Button>
            ) : (
              <Button
                onClick={() => navigate("/login")}
                className="w-3/4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors duration-300"
              >
                Área do Cliente
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;