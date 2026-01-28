
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Medal, Star } from 'lucide-react';

const Awards: React.FC = () => {
  const distinctions = [
    {
      location: 'Istanbul, Turkey',
      year: '2025',
      event: '6TH INTERNATIONAL CHOCOLATE CUP',
      honors: [
        { title: 'Grand Prize Cup', subtitle: 'The Ultimate Distinction', icon: <Trophy size={18} /> },
        { title: 'Double Gold Medals', subtitle: 'Excellence in Craftsmanship', icon: <Medal size={18} /> },
        { title: 'Double Bronze Medals', subtitle: 'Technique & Innovation', icon: <Medal size={18} /> }
      ]
    },
    {
      location: 'Tashkent, Uzbekistan',
      year: 'International Debut',
      event: 'INTERNATIONAL CULINARY CHAMPIONSHIP',
      honors: [
        { title: 'Gold Medal Distinction', subtitle: 'Largest Pastry Presentation', icon: <Award size={18} /> },
        { title: 'Bronze Medal Distinction', subtitle: 'Meat Preparation Mastery', icon: <Medal size={18} /> }
      ]
    }
  ];

  return (
    <section id="honors" className="py-32 px-6 md:px-12 bg-luxury-black relative overflow-hidden">
      {/* Decorative Gold Flourish Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 opacity-[0.03] pointer-events-none select-none">
        <svg width="1000" height="400" viewBox="0 0 1000 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M500 0C223.858 0 0 223.858 0 400H1000C1000 223.858 776.142 0 500 0Z" fill="#c5a059"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex justify-center mb-6"
          >
            <div className="w-12 h-12 flex items-center justify-center border border-gold-400/30 rounded-full text-gold-400">
              <Star size={24} fill="currentColor" />
            </div>
          </motion.div>
          <motion.h4 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-sans text-xs tracking-[0.6em] text-gold-500 uppercase mb-4"
          >
            A Legacy of Excellence
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-8xl text-luxury-cream"
          >
            Global <span className="italic text-gold-400 font-signature normal-case">Distinctions</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {distinctions.map((d, i) => (
            <motion.div
              key={d.event}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative p-1 bg-gradient-to-br from-gold-500/20 via-transparent to-gold-500/5 group"
            >
              <div className="h-full p-12 bg-luxury-slate border border-gold-400/10 transition-all duration-700 group-hover:bg-luxury-black/60 group-hover:border-gold-400/30">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <span className="font-sans text-[10px] tracking-[0.4em] text-gold-500 uppercase block mb-2">{d.location}</span>
                    <span className="font-cormorant text-lg italic text-gold-200/40">{d.year}</span>
                  </div>
                  <div className="text-gold-400/30 group-hover:text-gold-400 transition-colors">
                    <Trophy size={40} strokeWidth={1} />
                  </div>
                </div>

                <h3 className="font-serif text-3xl md:text-4xl text-luxury-cream mb-12 leading-tight tracking-wide border-b border-gold-400/10 pb-8 uppercase">
                  {d.event}
                </h3>
                
                <div className="space-y-8">
                  {d.honors.map((honor, idx) => (
                    <motion.div 
                      key={honor.title}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (idx * 0.1) }}
                      className="flex items-center gap-6 group/item"
                    >
                      <div className="w-10 h-10 flex items-center justify-center bg-luxury-black border border-gold-500/20 text-gold-400 group-hover/item:border-gold-500 transition-all">
                        {honor.icon}
                      </div>
                      <div>
                        <span className="block font-sans text-sm tracking-widest text-luxury-cream uppercase group-hover/item:text-gold-400 transition-colors">
                          {honor.title}
                        </span>
                        <span className="block font-cormorant text-xs italic text-gold-100/40 uppercase tracking-widest mt-1">
                          {honor.subtitle}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;
