"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface HeaderProps {
  isLoggedIn: boolean;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn }) => {
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Erro ao fazer logout: " + error.message);
    } else {
      toast.success("Logout realizado com sucesso!");
    }
  };

  return (
    <header className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">Figcodes</Link>
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">Início</Link>
          <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors">Sobre Nós</Link>
          <Link to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">Contato</Link>
          {isLoggedIn ? (
            <Button onClick={handleLogout} variant="ghost" className="text-gray-600 hover:text-blue-600">Sair</Button>
          ) : (
            <Link to="/login">
              <Button variant="ghost" className="text-gray-600 hover:text-blue-600">Entrar</Button>
            </Link>
          )}
        </nav>
        <div className="md:hidden">
          {/* Mobile menu icon/button will go here */}
          <Button variant="ghost">☰</Button>
        </div>
      </div>
    </header>
  );
};

export default Header;