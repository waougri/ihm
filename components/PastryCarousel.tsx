
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PortfolioItem } from '../types';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface CarouselProps {
  title: string;
  subtitle: string;
  items: PortfolioItem[];
  id: string;
}

const PastryCarousel: React.FC<CarouselProps> = ({ title, subtitle, items, id }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section id={id} className="py-24 px-6 md:px-12 bg-luxury-black overflow-hidden">
      <div className="max-w-7xl mx-auto mb-16 relative">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="font-sans text-xs tracking-[0.4em] text-gold-500 uppercase mb-4">{subtitle}</h3>
            <h2 className="font-serif text-4xl md:text-6xl text-luxury-cream">{title}</h2>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={scrollLeft}
              className="p-4 border border-gold-400/30 text-gold-400 hover:bg-gold-400 hover:text-luxury-black transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={scrollRight}
              className="p-4 border border-gold-400/30 text-gold-400 hover:bg-gold-400 hover:text-luxury-black transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>

      <div 
        ref={containerRef}
        className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-12"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="flex-shrink-0 w-80 md:w-[450px] group snap-start"
          >
            <div className="relative aspect-[3/4] overflow-hidden mb-6">
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 p-8 translate-y-10 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                <p className="font-cormorant text-xl text-gold-200 italic">{item.description}</p>
              </div>
            </div>
            <h4 className="font-serif text-2xl text-luxury-cream mb-2 group-hover:text-gold-400 transition-colors">
              {item.title}
            </h4>
            <div className="w-12 h-[1px] bg-gold-600 transition-all duration-500 group-hover:w-full"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PastryCarousel;
