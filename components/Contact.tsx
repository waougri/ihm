
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Instagram, Facebook, Globe } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 bg-luxury-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.h4 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-sans text-[10px] md:text-xs tracking-[0.5em] text-gold-500 uppercase mb-6"
          >
            Professional Gateway
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-7xl text-luxury-cream mb-4 uppercase tracking-tighter"
          >
            Connect <span className="italic text-gold-400 font-serif lowercase">Directly</span>
          </motion.h2>
          <p className="font-cormorant text-lg md:text-xl text-gold-200/60 italic max-w-xl mx-auto px-4">
            Based in Casablanca, operating across international borders for culinary excellence.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-luxury-slate border border-gold-400/10 p-8 sm:p-12 md:p-20 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle geometric pattern overlay */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
            <svg width="100%" height="100%">
              <pattern id="pattern-contact" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40 L40 0 M-10 10 L10 -10 M30 50 L50 30" stroke="currentColor" strokeWidth="0.5" fill="none" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#pattern-contact)" />
            </svg>
          </div>

          <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-gold-400/20 -translate-y-4 translate-x-4 hidden md:block"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b border-l border-gold-400/20 translate-y-4 -translate-x-4 hidden md:block"></div>

          <div className="grid lg:grid-cols-2 gap-12 md:gap-20 relative z-10">
            <div className="space-y-10">
              <div>
                <h3 className="font-serif text-xl md:text-2xl text-gold-400 mb-6 flex items-center gap-3 tracking-widest uppercase">
                  <Globe size={18} /> Master Identity
                </h3>
                <div className="space-y-4">
                  <p className="font-sans text-sm tracking-[0.3em] text-luxury-cream font-bold uppercase">ILHAM ELAMMARI</p>
                  <p className="font-sans text-[10px] tracking-[0.3em] text-gold-500/80 uppercase">Executive Pastry Chef</p>
                  <p className="font-sans text-[10px] tracking-[0.3em] text-gold-500/80 uppercase">Gastronomy Expert</p>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl md:text-2xl text-gold-400 mb-6 tracking-widest uppercase">Social Channels</h3>
                <div className="flex gap-4">
                  <a href="#" className="p-3 bg-luxury-black border border-gold-400/10 text-gold-400 hover:text-luxury-cream hover:bg-gold-500 transition-all rounded-full shadow-xl">
                    <Instagram size={18} />
                  </a>
                  <a href="#" className="p-3 bg-luxury-black border border-gold-400/10 text-gold-400 hover:text-luxury-cream hover:bg-gold-500 transition-all rounded-full shadow-xl">
                    <Facebook size={18} />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-10">
              <h3 className="font-serif text-xl md:text-2xl text-gold-400 mb-6 tracking-widest uppercase">Contact Access</h3>
              <div className="space-y-6 md:space-y-8">
                <a href="mailto:ielammari99@gmail.com" className="group flex items-center gap-4 md:gap-6">
                  <div className="p-4 bg-luxury-black border border-gold-400/10 text-gold-400 group-hover:bg-gold-500 group-hover:text-luxury-black transition-all shadow-lg">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-gold-500/60 mb-1 font-bold">Inquiries</span>
                    <span className="font-sans text-xs md:text-sm tracking-wider text-luxury-cream group-hover:text-gold-400 transition-colors">ielammari99@gmail.com</span>
                  </div>
                </a>

                <a href="tel:+212669624213" className="group flex items-center gap-4 md:gap-6">
                  <div className="p-4 bg-luxury-black border border-gold-400/10 text-gold-400 group-hover:bg-gold-500 group-hover:text-luxury-black transition-all shadow-lg">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-gold-500/60 mb-1 font-bold">Direct Line</span>
                    <span className="font-sans text-xs md:text-sm tracking-wider text-luxury-cream group-hover:text-gold-400 transition-colors">+212 669 62 42 13</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 md:gap-6">
                  <div className="p-4 bg-luxury-black border border-gold-400/10 text-gold-400 shadow-lg">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-gold-500/60 mb-1 font-bold">Studio</span>
                    <span className="font-sans text-xs md:text-sm tracking-wider text-luxury-cream">Casablanca, Morocco</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
