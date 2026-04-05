import { motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, Clock, BadgeEuro } from 'lucide-react';

const reasons = [
  {
    title: 'Laadukas työnjälki',
    description: 'Emme tingi laadusta. Käytämme vain parhaita materiaaleja ja työkaluja varmistaaksemme kestävän lopputuloksen.',
    icon: CheckCircle2,
  },
  {
    title: 'Luotettava palvelu',
    description: 'Pidämme sen minkä lupaamme. Aikataulut pitävät ja viestintä on avointa koko projektin ajan.',
    icon: ShieldCheck,
  },
  {
    title: 'Kilpailukykyinen hinnoittelu',
    description: 'Tarjoamme korkeaa laatua järkevään hintaan. Pyydä tarjous ja ylläty positiivisesti.',
    icon: BadgeEuro,
  },
  {
    title: 'Vankka kokemus',
    description: 'Vuosien kokemus metallikatoista ja vaativista teräsrakenteista takaa onnistuneen lopputuloksen.',
    icon: Clock,
  },
];

export default function WhyUs() {
  return (
    <section id="miksi-me" className="py-24 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] text-gray-500 uppercase mb-4">Miksi valita meidät?</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
              Peltisepän tarkkuutta ja <br /> suomalaista luotettavuutta
            </h3>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed">
              Valitsemalla Brennos Pelti Oy:n, saat kumppanin joka ymmärtää Suomen vaihtelevat sääolosuhteet ja niiden asettamat vaatimukset katoille.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-3"
                >
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-sm">
                    <reason.icon className="text-white" size={24} />
                  </div>
                  <h4 className="text-lg font-bold">{reason.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="aspect-square border border-white/10 p-12 flex items-center justify-center">
              <div className="text-center">
                <p className="text-8xl font-bold mb-4">24/7</p>
                <p className="text-xl text-gray-400 uppercase tracking-widest">Ammattitaito käytössäsi</p>
              </div>
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
