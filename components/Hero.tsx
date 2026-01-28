
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* High-quality Pâtisserie Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-fixed opacity-40 grayscale-[20%]"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=2000)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/90 via-transparent to-luxury-black"></div>
      </div>

      {/* Decorative prestigious framing elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-6 md:inset-12 border border-gold-500/10 pointer-events-none"
      />
      <div className="absolute top-12 left-12 w-24 h-24 border-t border-l border-gold-500/40 pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-12 right-12 w-24 h-24 border-b border-r border-gold-500/40 pointer-events-none hidden md:block"></div>

      <div className="relative z-10 text-center px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex justify-center mb-10"
        >
          <svg width="60" height="60" viewBox="0 0 100 100" className="text-gold-400 opacity-60">
            <path d="M50 0 L65 35 L100 50 L65 65 L50 100 L35 65 L0 50 L35 35 Z" fill="currentColor" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="block font-sans text-xs md:text-sm tracking-[0.8em] text-gold-400 uppercase mb-8 font-medium">
            Executive Gastronomy Expert
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-[9rem] text-luxury-cream leading-none mb-4 tracking-tighter uppercase font-medium">
            Ilham <span className="italic text-gold-400 font-serif lowercase tracking-normal block md:inline md:ml-6">Elammari</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 280 }}
          transition={{ delay: 0.6, duration: 1.5 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-gold-400/50 to-transparent mx-auto mb-12"
        ></motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col items-center justify-center gap-6 mb-16"
        >
          <span className="font-cormorant text-xl sm:text-2xl md:text-4xl text-gold-100 tracking-[0.15em] italic uppercase font-light text-balance max-w-2xl">
            The Master of Pâtisserie d'Excellence
          </span>
          <div className="flex gap-4 items-center opacity-60">
            <span className="h-[1px] w-6 bg-gold-400"></span>
            <span className="font-sans text-[9px] tracking-[0.6em] text-gold-500 uppercase">Est. 1993 • Casablanca • International Gold Medalist</span>
            <span className="h-[1px] w-6 bg-gold-400"></span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="flex flex-col sm:flex-row gap-8 md:gap-12 justify-center items-center"
        >
          <a 
            href="#pastries"
            className="group relative px-16 py-6 overflow-hidden border border-gold-400/40 rounded-sm w-full sm:w-auto"
          >
            <div className="absolute inset-0 bg-gold-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
            <span className="relative font-sans text-xs tracking-[0.4em] uppercase text-gold-400 group-hover:text-luxury-black transition-colors font-semibold">View Masterpieces</span>
          </a>
          <a 
            href="#journey"
            className="group font-sans text-xs tracking-[0.4em] uppercase text-luxury-cream/80 hover:text-gold-400 transition-all flex items-center gap-4 py-2"
          >
            Professional Heritage
            <span className="w-8 h-[1px] bg-gold-500/40 group-hover:w-16 transition-all duration-500"></span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-sans text-[7px] tracking-[0.7em] text-gold-500/40 uppercase">Discover</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-gold-500/50 to-transparent"
        ></motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
