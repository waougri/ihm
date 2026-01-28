
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Awards from './components/Awards';
import PastryCarousel from './components/PastryCarousel';
import Contact from './components/Contact';
import { MOROCCAN_PASTRY, MOROCCAN_CUISINE } from './constants';
import { motion, useScroll, useSpring } from 'framer-motion';

const Philosophy: React.FC = () => {
  const pillars = [
    { title: 'Excellence', desc: 'A relentless pursuit of perfection, evidenced by a 99% order accuracy in the world’s most demanding retail environments.' },
    { title: 'Artistry', desc: 'Mastering the delicate equilibrium between ancestral Moroccan heritage and contemporary French technical avant-garde.' },
    { title: 'Prestige', desc: 'A decorated career spanning three decades, honored with Grand Prizes in Istanbul and Gold Medals in Central Asia.' }
  ];

  return (
    <section className="py-32 md:py-40 bg-luxury-black relative overflow-hidden">
       {/* Decorative Large Background Typography */}
       <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center opacity-[0.01] select-none pointer-events-none">
          <span className="text-[25vw] font-serif font-black whitespace-nowrap tracking-tighter">ELAMMARI</span>
       </div>

       <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-16 md:gap-24">
            {pillars.map((p, i) => (
              <motion.div 
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="relative mb-10 md:mb-12 flex justify-center">
                  <span className="font-serif text-sm italic text-gold-600 block mb-2 tracking-widest uppercase">Pillar 0{i + 1}</span>
                  <div className="absolute -bottom-4 w-12 h-[1px] bg-gold-400/20"></div>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-luxury-cream mb-6 md:mb-8 group-hover:text-gold-400 transition-colors uppercase tracking-[0.2em] font-medium">{p.title}</h3>
                <p className="font-sans text-[10px] md:text-[11px] tracking-[0.3em] text-gold-100/30 uppercase leading-loose max-w-[280px] mx-auto group-hover:text-gold-100/60 transition-colors">
                  {p.desc}
                </p>
                <div className="w-6 h-6 border-l border-b border-gold-400/20 mx-auto mt-10 md:mt-12 rotate-45 group-hover:border-gold-400 transition-all duration-700"></div>
              </motion.div>
            ))}
          </div>
       </div>
    </section>
  );
};

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-luxury-black text-luxury-cream selection:bg-gold-500 selection:text-luxury-black font-sans overflow-x-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gold-500 z-[70] origin-left shadow-[0_0_15px_rgba(184,141,68,0.5)]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        
        <div className="bg-luxury-black relative z-10">
          <About />
          <Philosophy />
          <Awards />
          <Experience />

          <div className="py-16 md:py-24 bg-luxury-black">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center gap-4 md:gap-8 mb-4">
                <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-gold-400/20"></div>
                <span className="font-serif text-3xl md:text-4xl text-gold-400/40 uppercase tracking-[0.3em]">Masterpieces</span>
                <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-gold-400/20"></div>
              </div>
            </div>
          </div>

          <PastryCarousel 
            id="pastries"
            title="Sweets of Maghreb"
            subtitle="The Heritage Collection"
            items={MOROCCAN_PASTRY}
          />

          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gold-400/20 to-transparent"></div>

          <PastryCarousel 
            id="cuisine"
            title="Imperial Gastronomy"
            subtitle="Savory Masterpieces"
            items={MOROCCAN_CUISINE}
          />

          <div className="relative py-48 md:py-72 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0 bg-cover bg-center bg-fixed opacity-15" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1541167760496-1628856ab752?auto=format&fit=crop&q=80&w=2000)' }}></div>
            <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-luxury-black/60 to-luxury-black"></div>
            <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5 }}
                className="mb-12"
              >
                <svg width="30" height="30" viewBox="0 0 100 100" className="text-gold-400 opacity-40 mx-auto mb-8">
                  <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor" />
                </svg>
                <p className="font-serif text-2xl md:text-6xl text-luxury-cream leading-[1.3] italic font-light text-balance">
                  "Respect the legacy of the past while pioneering the avant-garde techniques of the future."
                </p>
                <div className="mt-12 flex flex-col items-center gap-2">
                  <h4 className="font-serif text-3xl text-gold-400 uppercase tracking-widest">Ilham Elammari</h4>
                  <div className="w-16 h-[1px] bg-gold-400/30 mt-4"></div>
                </div>
              </motion.div>
            </div>
          </div>

          <Contact />
        </div>
      </main>

      <footer className="py-20 md:py-24 px-6 border-t border-gold-400/10 bg-luxury-black relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-[0.03] font-serif font-black text-[25vw] pointer-events-none translate-x-1/4 translate-y-1/4 select-none">
          EST.93
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 md:gap-16 relative z-10">
          <div className="flex flex-col items-center md:items-start group">
            <span className="font-serif text-2xl md:text-3xl text-gold-400 tracking-[0.3em] mb-2 group-hover:text-luxury-cream transition-colors duration-700 font-bold">ILHAM ELAMMARI</span>
            <span className="font-cormorant text-xl md:text-2xl text-gold-300/40 mb-6 uppercase tracking-widest italic">Maître d'Excellence Gastronomique</span>
            <span className="text-[9px] text-gold-100/20 uppercase tracking-[0.5em] font-medium">Casablanca, Morocco</span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {['Heritage', 'Honors', 'Journey', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="group flex flex-col items-center gap-1"
              >
                <span className="text-[9px] md:text-[10px] font-sans tracking-[0.4em] text-gold-100/40 group-hover:text-gold-400 uppercase transition-all font-bold">{item}</span>
                <div className="w-0 h-[1px] bg-gold-400 group-hover:w-full transition-all duration-500"></div>
              </a>
            ))}
          </div>

          <div className="text-[9px] font-sans tracking-[0.5em] text-gold-100/20 uppercase hidden lg:flex items-center gap-4">
            A Legacy of <span className="text-gold-500/50">Gastronomy</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
