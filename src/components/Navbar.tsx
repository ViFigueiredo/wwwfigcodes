import { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  const isHomePage = location.pathname === '/';

  const navLinks = [
    { to: 'hero-section', label: 'Início' },
    { to: 'services-section', label: 'Serviços' },
    { to: 'solutions-section', label: 'Soluções' },
    { to: 'testimonials-section', label: 'Experiências' },
    { to: 'ceo-section', label: 'Sobre Nós' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (to: string) => {
    setIsOpen(false);
    if (!isHomePage) {
      // Se não estiver na home, navega para a home com o hash
      // O App.tsx já tem um useEffect para lidar com o scroll baseado no hash
      navigate(`/#${to}`);
    }
  };

  const getLinkClasses = (isActive: boolean = false) => {
    const baseClasses = "cursor-pointer text-lg font-medium transition-colors duration-300";
    const colorClasses = isScrolled 
      ? "text-gray-700 hover:text-blue-600" 
      : "text-white hover:text-gray-200";
    const activeClasses = isActive 
      ? (isScrolled ? "text-blue-600 font-bold" : "text-white font-bold") 
      : "";
      
    return `${baseClasses} ${colorClasses} ${activeClasses}`;
  };

  const getMobileLinkClasses = (isActive: boolean = false) => {
    const baseClasses = "block px-3 py-2 rounded-md text-base font-medium cursor-pointer";
    const colorClasses = "text-gray-700 hover:text-blue-600";
    const activeClasses = isActive ? "text-blue-600 font-bold" : "";
    
    return `${baseClasses} ${colorClasses} ${activeClasses}`;
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            {isHomePage ? (
              <ScrollLink to="hero-section" spy={true} smooth={true} offset={-80} duration={500} className="cursor-pointer">
                <img className={`h-10 transition-all duration-300 ${isScrolled || isOpen ? '' : 'filter brightness-0 invert'}`} src="/logo.png" alt="Figcodes Logo" />
              </ScrollLink>
            ) : (
              <RouterLink to="/" className="cursor-pointer">
                <img className={`h-10 transition-all duration-300 ${isScrolled || isOpen ? '' : 'filter brightness-0 invert'}`} src="/logo.png" alt="Figcodes Logo" />
              </RouterLink>
            )}
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              isHomePage ? (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  className={getLinkClasses()}
                  activeClass={`font-bold ${isScrolled ? 'text-blue-600' : 'text-white'}`}
                >
                  {link.label}
                </ScrollLink>
              ) : (
                <span
                  key={link.to}
                  onClick={() => handleNavClick(link.to)}
                  className={getLinkClasses()}
                >
                  {link.label}
                </span>
              )
            ))}
            {isHomePage ? (
              <ScrollLink to="contact-form" spy={true} smooth={true} offset={-80} duration={500}>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Contato
                </Button>
              </ScrollLink>
            ) : (
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => handleNavClick('contact-form')}
              >
                Contato
              </Button>
            )}
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`transition-colors duration-300 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white pb-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks.map((link) => (
              isHomePage ? (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  className={getMobileLinkClasses()}
                  activeClass="text-blue-600 font-bold"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </ScrollLink>
              ) : (
                <span
                  key={link.to}
                  onClick={() => handleNavClick(link.to)}
                  className={getMobileLinkClasses()}
                >
                  {link.label}
                </span>
              )
            ))}
            {isHomePage ? (
              <ScrollLink 
                to="contact-form" 
                spy={true} 
                smooth={true} 
                offset={-80} 
                duration={500} 
                className="w-full px-3 py-2" 
                onClick={() => setIsOpen(false)}
              >
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Contato
                </Button>
              </ScrollLink>
            ) : (
              <div className="w-full px-3 py-2">
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => handleNavClick('contact-form')}
                >
                  Contato
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;