"use client";

import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom

export const MadeWithDyad: React.FC = () => {
  return (
    <div className="p-4 text-center text-gray-600 text-sm flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-4">
      <p>&copy; {new Date().getFullYear()} Figcodes. Todos os direitos reservados.</p>
      <div className="flex space-x-4">
        <Link to="/termos-de-uso" className="hover:underline text-blue-600">Termos de Uso</Link>
        <Link to="/politica-de-privacidade" className="hover:underline text-blue-600">Política de Privacidade</Link>
      </div>
      <a
        href="https://www.dyad.sh/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline"
      >
        Made with Dyad
      </a>
    </div>
  );
};