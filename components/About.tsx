
import React from 'react';
import { motion } from 'framer-motion';
import ilham from "../assets/ilham.jpeg";
const About: React.FC = () => {
  const certs = [
    "Professional Chef Diploma (CEG)",
    "International Sustainability Certificate",
    "HACCP & Food Safety Certified (CEG)",
    "Pastry and Baking CAP (Class of 2019)"
  ];

  return (
    <section id="heritage" className="py-24 md:py-32 px-6 md:px-12 bg-luxury-slate relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold-500/5 -skew-x-12 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 md:gap-24 items-center relative">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative z-10 aspect-[4/5] border border-gold-400/20 p-4 sm:p-6 bg-luxury-black/40 backdrop-blur-sm shadow-2xl">
            <img 
              src={ilham}
              alt="Ilham Elammari in her culinary studio" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 rounded-sm"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 bg-gold-600 p-6 md:p-10 hidden sm:block z-20 shadow-2xl"
          >
            <h5 className="font-serif text-3xl md:text-5xl text-luxury-black italic mb-1">M.P.</h5>
            <span className="font-sans text-[9px] md:text-[10px] tracking-[0.3em] text-luxury-black uppercase font-bold border-t border-luxury-black/20 pt-2 block">Executive Chef</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2"
        >
          <span className="font-sans text-xs tracking-[0.5em] text-gold-500 uppercase mb-6 md:mb-8 block">The Master's Portfolio</span>
          <h2 className="font-serif text-4xl md:text-7xl text-luxury-cream mb-8 md:mb-10 leading-[1.1]">
            Heritage Meets <span className="italic text-gold-400">Excellence</span>
          </h2>
          
          <div className="space-y-6 md:space-y-8 font-cormorant text-xl md:text-2xl text-gold-100/70 leading-relaxed italic text-balance">
            <p className="relative">
              <span className="absolute -left-6 top-0 text-5xl md:text-6xl text-gold-600/20 font-serif">"</span>
              As an Executive Pastry Chef, Ilham Elammari orchestrates the symphony of Moroccan flavors with the surgical precision of French technique.
            </p>
            <p className="not-italic font-sans text-sm md:text-base text-luxury-cream/60 border-l border-gold-600/30 pl-6 md:pl-8 py-2">
              With a career marked by international accolades and leadership roles in Casablanca's premier establishments, she has mastered the art of high-volume luxury retail, maintaining an industry-leading 99% order accuracy and consistency rate. Her education at Carrefour D'arts Culinaires laid the foundation for her visionary career.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {certs.map((cert) => (
              <div key={cert} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0"></div>
                <span className="text-[10px] uppercase tracking-widest text-luxury-cream/80 font-medium">{cert}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 md:mt-16 border-t border-gold-400/10 pt-8 flex flex-col items-start gap-1">
             <h4 className="font-serif text-3xl text-gold-400 uppercase tracking-widest">Ilham Elammari</h4>
             <p className="font-sans text-[9px] md:text-[10px] tracking-[0.4em] text-gold-500 uppercase">Executive Chef & Gastronomy Expert</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
