import { motion } from 'motion/react';
import { Mail, Linkedin, MapPin, Send, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="yhteystiedot" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-4">Ota yhteyttä</h2>
            <h3 className="text-4xl font-bold text-brand-dark mb-8 tracking-tight">
              Pyydä ilmainen hinta-arvio
            </h3>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              Tarvitsetko peltitöiden ammattilaista? Ota yhteyttä jo tänään, niin katsotaan yhdessä paras ratkaisu projektiisi.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-sm shadow-sm">
                  <Mail className="text-brand-dark" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Sähköposti</p>
                  <a href="mailto:brenoxoy@gmail.com" className="text-xl font-bold text-brand-dark hover:text-gray-500 transition-colors">
                    brenoxoy@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-sm shadow-sm">
                  <MapPin className="text-brand-dark" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Sijainti</p>
                  <p className="text-xl font-bold text-brand-dark">Vantaa, Suomi</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-sm shadow-sm">
                  <Linkedin className="text-brand-dark" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">LinkedIn</p>
                  <a 
                    href="https://linkedin.com/in/brendon-voitk-44a1953b6" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xl font-bold text-brand-dark hover:text-gray-500 transition-colors"
                  >
                    Brendon Voitk
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 shadow-xl rounded-sm"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-brand-dark uppercase tracking-wider">Nimi</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-brand-light border-none focus:ring-2 focus:ring-brand-dark outline-hidden transition-all"
                    placeholder="Matti Meikäläinen"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-brand-dark uppercase tracking-wider">Sähköposti</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-brand-light border-none focus:ring-2 focus:ring-brand-dark outline-hidden transition-all"
                    placeholder="matti@esimerkki.fi"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-bold text-brand-dark uppercase tracking-wider">Palvelu</label>
                <select
                  id="service"
                  className="w-full px-4 py-3 bg-brand-light border-none focus:ring-2 focus:ring-brand-dark outline-hidden transition-all"
                >
                  <option>Metallikaton asennus</option>
                  <option>Peltityöt</option>
                  <option>Metallisuunnittelu</option>
                  <option>Teräsrakenteet</option>
                  <option>Muu</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-brand-dark uppercase tracking-wider">Viesti</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-brand-light border-none focus:ring-2 focus:ring-brand-dark outline-hidden transition-all"
                  placeholder="Kerro lyhyesti projektistasi..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-brand-dark text-white py-4 font-bold text-lg hover:bg-brand-gray transition-all flex items-center justify-center space-x-2"
              >
                <span>Lähetä viesti</span>
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
