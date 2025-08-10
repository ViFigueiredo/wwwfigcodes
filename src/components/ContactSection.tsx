"use client";

import React from 'react';
import { ContactForm } from './ContactForm'; // Import ContactForm

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Entre em Contato</h2>
        <p className="text-lg text-gray-600 mb-8">Estamos aqui para ajudar. Envie-nos uma mensagem!</p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;