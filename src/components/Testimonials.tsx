import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Matti Järvinen',
    role: 'Omakotitaloasuja, Vantaa',
    content: 'Brendon teki upean työn meidän konesaumakaton kanssa. Työn jälki on erittäin siistiä ja kaikki sujui sovitussa aikataulussa. Voin suositella lämpimästi!',
    stars: 5,
  },
  {
    name: 'Liisa Korhonen',
    role: 'Kiinteistöpäällikkö',
    content: 'Tarvitsimme nopealla aikataululla pellitykset liikerakennukseen. Brennos Pelti hoiti homman ammattimaisesti ja hinta oli erittäin kilpailukykyinen.',
    stars: 5,
  },
  {
    name: 'Antti Niemi',
    role: 'Rakennusliike Oy',
    content: 'Luotettava kumppani teräsrakenteiden ja peltitöiden osalta. Tarkkuus ja huolellisuus ovat tällä yrityksellä huippuluokkaa.',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="referenssit" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-4">Asiakaskokemukset</h2>
          <p className="text-4xl font-bold text-brand-dark tracking-tight">
            Mitä asiakkaamme sanovat
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-brand-light rounded-sm relative"
            >
              <Quote className="absolute top-6 right-6 text-gray-200" size={40} />
              <div className="flex mb-4">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} size={16} className="text-brand-dark fill-brand-dark" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-8 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div>
                <p className="font-bold text-brand-dark">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
