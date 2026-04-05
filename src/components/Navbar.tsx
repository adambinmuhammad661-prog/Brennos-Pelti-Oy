import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Palvelut', href: '#palvelut' },
    { name: 'Meistä', href: '#meista' },
    { name: 'Miksi me?', href: '#miksi-me' },
    { name: 'Referenssit', href: '#referenssit' },
    { name: 'Yhteystiedot', href: '#yhteystiedot' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className={`text-2xl font-bold tracking-tighter ${scrolled ? 'text-brand-dark' : 'text-brand-dark'}`}>
              BRENNOS <span className="text-gray-500">PELTI</span>
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-brand-dark hover:text-gray-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#yhteystiedot"
              className="bg-brand-dark text-white px-5 py-2.5 rounded-sm text-sm font-semibold hover:bg-brand-gray transition-all"
            >
              Pyydä tarjous
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-dark p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-brand-dark hover:bg-gray-50"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#yhteystiedot"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-brand-dark text-white px-5 py-4 rounded-sm text-base font-semibold"
                >
                  Pyydä tarjous
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
