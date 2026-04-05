import { Linkedin, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <span className="text-2xl font-bold tracking-tighter mb-6 block">
              BRENNOS <span className="text-gray-500">PELTI</span>
            </span>
            <p className="text-gray-400 max-w-xs leading-relaxed">
              Ammattitaitoista peltityötä ja kattourakointia Vantaalla ja koko Uudenmaan alueella.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Linkit</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#palvelut" className="hover:text-white transition-colors">Palvelut</a></li>
              <li><a href="#meista" className="hover:text-white transition-colors">Meistä</a></li>
              <li><a href="#miksi-me" className="hover:text-white transition-colors">Miksi me?</a></li>
              <li><a href="#referenssit" className="hover:text-white transition-colors">Referenssit</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Yhteystiedot</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center space-x-3">
                <Mail size={18} />
                <a href="mailto:brenoxoy@gmail.com" className="hover:text-white transition-colors">brenoxoy@gmail.com</a>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={18} />
                <span>Vantaa, Suomi</span>
              </li>
              <li className="flex items-center space-x-3">
                <Linkedin size={18} />
                <a 
                  href="https://linkedin.com/in/brendon-voitk-44a1953b6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:row justify-between items-center text-gray-500 text-sm">
          <p>© {currentYear} Brennos Pelti Oy. Kaikki oikeudet pidätetään.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Tietosuojaseloste</a>
            <a href="#" className="hover:text-white transition-colors">Käyttöehdot</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
