import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="meista" className="py-24 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-gray-200 rounded-sm overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop"
                alt="Brendon Voitk työssä"
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-brand-dark text-white p-8 hidden md:block">
              <p className="text-2xl font-bold mb-1">Brendon Voitk</p>
              <p className="text-sm text-gray-400 uppercase tracking-widest">Omistaja & Peltiseppä</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-4">Meistä</h2>
            <h3 className="text-4xl font-bold text-brand-dark mb-8 leading-tight">
              Kokenutta ammattitaitoa <br /> jokaisessa saumassa
            </h3>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Brennos Pelti Oy on Vantaalla toimiva peltityö- ja kattourakointiyritys, jonka perustaja Brendon Voitk on kokenut peltityön ammattilainen.
              </p>
              <p>
                Erikoisosaamisemme kattaa kaiken perinteisistä konesaumakatoista moderneihin metallirakenteisiin. Meille jokainen projekti on kunnia-asia, ja panostamme erityisesti työn tarkkuuteen ja pitkäikäisyyteen.
              </p>
              <p>
                Palvelemme niin yksityisiä kotitalouksia kuin suuria rakennusliikkeitä koko Uudenmaan alueella, tarjoten aina luotettavaa ja aikataulussa pysyvää palvelua.
              </p>
            </div>
            <div className="mt-10 flex items-center space-x-8">
              <div>
                <p className="text-3xl font-bold text-brand-dark">100%</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Tyytyväisyys</p>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <p className="text-3xl font-bold text-brand-dark">Vantaa</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Paikallinen</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
