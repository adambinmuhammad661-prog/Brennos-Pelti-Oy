import { motion } from 'motion/react';
import { Home, Hammer, Ruler, Layers, Factory } from 'lucide-react';

const services = [
  {
    title: 'Metallikattojen asennus ja korjaus',
    description: 'Kestävät ja tyylikkäät metallikatot ammattitaidolla asennettuna. Myös kattavat korjauspalvelut.',
    icon: Home,
  },
  {
    title: 'Peltityöt ja pellitykset',
    description: 'Tarkat listoitukset, ikkunapellit ja muut rakennuspeltityöt mittatilaustyönä.',
    icon: Hammer,
  },
  {
    title: 'Metallisuunnittelu',
    description: 'Asiantunteva suunnittelu metallirakenteille ja peltiratkaisuille tarpeidesi mukaan.',
    icon: Ruler,
  },
  {
    title: 'Teräsrakenteet',
    description: 'Vahvat ja kestävät teräsrakenteet rakennusprojekteihin ja teollisuuteen.',
    icon: Layers,
  },
  {
    title: 'Metallin valmistus',
    description: 'Korkealaatuinen metallin valmistus (fabrication) ja erikoisosien tuotanto.',
    icon: Factory,
  },
];

export default function Services() {
  return (
    <section id="palvelut" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-4">Palvelumme</h2>
          <p className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight">
            Kattavat metalli- ja peltiratkaisut
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border border-gray-100 hover:border-brand-dark transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-brand-light flex items-center justify-center mb-6 group-hover:bg-brand-dark transition-colors">
                <service.icon className="text-brand-dark group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-brand-dark">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
