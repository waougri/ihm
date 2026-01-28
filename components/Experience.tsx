
import React from 'react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  const journey = [
    {
      role: 'EXECUTIVE PASTRY CHEF',
      location: 'Patisserie Tayert, Casablanca',
      years: '2021 — 2025',
      points: [
        'Orchestrated 100% of production operations, overseeing procurement through to final quality assurance.',
        'Directed high-end French and Moroccan pastry sections with a focus on artisanal excellence.',
        'Achieved a 99% order accuracy rate for high-volume luxury retail operations.',
        'Managed premium supplier relationships to source the world’s finest ingredients.'
      ]
    },
    {
      role: 'CHEF DE PARTIE',
      location: 'Hôtel MOGADOR, Casablanca',
      years: '2017 — 2021',
      points: [
        'Exclusive guest artist at the CREMAI Exhibition, showcasing avant-garde pastry techniques.',
        'Managed complex logistics for luxury banquets serving over 500 elite guests.',
        'Maintained a zero-error margin in high-pressure culinary environments.',
        'Bridged traditional hospitality with modern gastronomy standards.'
      ]
    },
    {
      role: 'CHEF DE PARTIE',
      location: 'Pâtisserie Épi Blond, Casablanca',
      years: '2011 — 2017',
      points: [
        'Oversaw daily production of traditional French staples and signature artisanal breads.',
        'Implemented rigorous HACCP protocols to ensure world-class food safety standards.',
        'Optimized kitchen workflows for increased efficiency and product consistency.',
        'Mentored junior staff in the art of classical viennoiserie.'
      ]
    },
    {
      role: 'CHEF DE PARTIE',
      location: 'Pâtisserie SERRAJ, Casablanca',
      years: '2005 — 2011',
      points: [
        'Specialized in high-prestige traditional Moroccan ceremonial pastries.',
        'Managed intricate production schedules for large-scale social events and weddings.',
        'Perfected the balance of traditional spice blends and honey-based glazes.',
        'Led the quality control initiative for all traditional heritage collections.'
      ]
    },
    {
      role: 'CHEF DE PARTIE',
      location: 'Pâtisserie La PENSÉE, Casablanca',
      years: '2002 — 2005',
      points: [
        'Crafted artisanal French pastries with an emphasis on technical precision.',
        'Developed seasonal menus focusing on contemporary European techniques.',
        'Mastered the delicate science of puff pastry and decorative sugar work.',
        'Responsible for section management and inventory optimization.'
      ]
    },
    {
      role: 'APPRENTICE',
      location: 'Pâtisserie AMOUD, Casablanca',
      years: '1996 — 1999',
      points: [
        'Immersive training at Casablanca’s most prestigious patisserie.',
        'Learned the foundational pillars of classical French and Moroccan baking.',
        'Assisted Master Chefs in the creation of signature house specialties.',
        'Developed an early obsession with technical perfection and aesthetic discipline.'
      ]
    },
    {
      role: 'APPRENTICE',
      location: 'Pâtisserie BENNIS, Casablanca',
      years: '1993 — 1996',
      points: [
        'Formative years in the heart of Habous, learning ancestral Moroccan secrets.',
        'Mastered the intricate hand-work required for authentic heritage pastries.',
        'Learned the art of almond paste preparation and orange blossom distillation.',
        'Built the foundational work ethic of a future Executive Chef.'
      ]
    }
  ];

  return (
    <section id="journey" className="py-32 px-6 md:px-12 bg-luxury-slate relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-sans text-xs tracking-[0.5em] text-gold-500 uppercase mb-4 block">A Life Dedicated to Art</span>
            <h2 className="font-serif text-5xl md:text-7xl text-luxury-cream">Professional <span className="italic text-gold-400 font-signature normal-case">Chronology</span></h2>
          </motion.div>
        </div>

        <div className="grid gap-20 lg:gap-32 relative">
          <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold-400/50 via-gold-400/10 to-transparent lg:-translate-x-1/2 hidden md:block"></div>

          {journey.map((item, idx) => (
            <motion.div
              key={item.location + idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: (idx % 4) * 0.1 }}
              viewport={{ once: true }}
              className={`relative flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-start lg:items-center`}
            >
              <div className="absolute left-0 lg:left-1/2 w-3 h-3 bg-gold-500 rounded-full lg:-translate-x-1/2 z-10 hidden md:block shadow-[0_0_15px_rgba(197,160,89,0.5)]"></div>

              <div className={`w-full lg:w-[45%] ${idx % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:text-left lg:pl-16'} pl-8 lg:pl-0`}>
                <span className="font-serif text-3xl md:text-4xl text-gold-400/90 mb-2 block tracking-tight">{item.years}</span>
                <h3 className="font-serif text-2xl md:text-3xl text-luxury-cream mb-2 tracking-wide uppercase">{item.role}</h3>
                <p className="font-sans text-[10px] tracking-[0.4em] text-gold-500/60 uppercase mb-8 font-semibold italic">{item.location}</p>
                <ul className={`space-y-4 text-luxury-cream/70 font-sans text-sm tracking-wide leading-relaxed ${idx % 2 === 0 ? 'lg:items-end' : 'lg:items-start'} flex flex-col`}>
                  {item.points.map((p, i) => (
                    <li key={i} className={`flex gap-4 ${idx % 2 === 0 ? 'lg:flex-row-reverse' : 'flex-row'}`}>
                      <span className="text-gold-500 shrink-0 mt-1">◈</span>
                      <span className={idx % 2 === 0 ? 'lg:text-right' : 'text-left'}>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
