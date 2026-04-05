import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-height-[90vh] flex items-center pt-20 overflow-hidden bg-brand-light">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-gray-200 text-xs font-bold tracking-wider uppercase mb-6">
              Vantaa • Uusimaa • Suomi
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-brand-dark leading-[1.1] mb-6">
              Laadukkaat peltityöt ja <span className="text-gray-400">metallikatot</span> Vantaalla
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
              Kestävät ja ammattimaiset ratkaisut kotiin ja yrityksille. Brennos Pelti Oy on luotettava kumppanisi kaikissa kattourakoinneissa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#yhteystiedot"
                className="inline-flex items-center justify-center bg-brand-dark text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-brand-gray transition-all group"
              >
                Pyydä tarjous
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a
                href="#palvelut"
                className="inline-flex items-center justify-center border-2 border-brand-dark text-brand-dark px-8 py-4 rounded-sm font-bold text-lg hover:bg-brand-dark hover:text-white transition-all"
              >
                Tutustu palveluihin
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-square bg-brand-dark rounded-sm overflow-hidden shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1635424710928-0544e8512eae?q=80&w=2071&auto=format&fit=crop"
                alt="Metallikatto asennus"
                className="w-full h-full object-cover opacity-80 grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-dark/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-3xl font-bold">100%</p>
                <p className="text-sm uppercase tracking-widest opacity-80">Suomalaista laatua</p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-8 border-gray-200 -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
