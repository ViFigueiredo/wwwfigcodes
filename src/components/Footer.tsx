import { Instagram } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';
import { Link } from 'react-router-dom';

const Footer = () => {
  const socialLinks = [
    { icon: <Instagram />, href: "#", name: "Instagram" },
  ];

  const navLinks = [
    { to: 'hero-section', label: 'Início' },
    { to: 'services-section', label: 'Serviços' },
    { to: 'testimonials-section', label: 'Experiências' },
    { to: 'ceo-section', label: 'Sobre Nós' },
    { to: 'contact-form', label: 'Contato' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img src="/logo.png" alt="Figcodes Logo" className="h-12 mb-4 filter brightness-0 invert" />
            <p className="text-gray-300 max-w-xs">
              Soluções inteligentes em tecnologia, automação e comunicação digital para impulsionar seu negócio.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.to}>
                  <ScrollLink
                    to={link.to}
                    spy={true}
                    smooth={true}
                    offset={-80}
                    duration={500}
                    className="text-gray-300 hover:text-white cursor-pointer transition-colors"
                  >
                    {link.label}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4">Siga-nos</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map(social => (
                <a key={social.name} href={social.href} aria-label={social.name} className="text-gray-300 hover:text-white transition-colors">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Figcodes. Todos os direitos reservados.</p>
          <p>CNPJ 59.682.924/0001-68</p>
          <div className="mt-4 flex justify-center space-x-6">
            <Link to="/politica-de-privacidade" className="hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link to="/termos-de-uso" className="hover:text-white transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;