
import { PortfolioItem } from './types';

import corne from './assets/kaa3boghzal.jpeg';
import chebakkia from './assets/Chebakia-22.webp';
import briwates from './assets/briwates.jpg';
import ghriba from './assets/behla.jpeg';
import tagine from './assets/tagine.jpg';
import bastilla from './assets/bastilla.jpg';

export const MOROCCAN_PASTRY: PortfolioItem[] = [
  {
    id: 'mp1',
    title: 'Cornes de Gazelle Royale',
    description: 'Masterfully shaped crescents filled with almond paste, orange blossom water, and a whisper of Moroccan cinnamon.',
    imageUrl: corne,
    category: 'moroccan-pastry'
  },
  {
    id: 'mp2',
    title: 'Heritage Chebakia',
    description: 'Hand-folded flower pastries, fried to a crisp and glazed in organic honey, toasted sesame, and saffron.',
    imageUrl: chebakkia,
    category: 'moroccan-pastry'
  },
  {
    id: 'mp3',
    title: 'Almond & Honey Briouates',
    description: 'Architectural phyllo triangles bursting with toasted almonds, honey, and a hint of mastic.',
    imageUrl: briwates,
    category: 'moroccan-pastry'
  },
  {
    id: 'mp4',
    title: 'Artisanal Ghriba',
    description: 'Traditional cracked shortbread with walnut and sesame, celebrating the textures of old Casablanca.',
    imageUrl: ghriba,
    category: 'moroccan-pastry'
  }
];

export const MOROCCAN_CUISINE: PortfolioItem[] = [
  {
    id: 'mc1',
    title: 'Imperial Lamb Tagine',
    description: 'Braised Atlas lamb with caramelized prunes, golden almonds, and a velvet reduction of saffron and ginger.',
    imageUrl: tagine,
    category: 'moroccan-cuisine'
  },
  {
    id: 'mc2',
    title: 'Seafood Bastilla',
    description: 'A grand celebration of the Atlantic: crispy Warqa pastry layered with spiced monkfish, tiger shrimp, and herbs.',
    imageUrl: bastilla,
    category: 'moroccan-cuisine'
  },
  // {
  //   id: 'mc3',
  //   title: 'Royal Seven-Vegetable Couscous',
  //   description: 'Feather-light semolina steamed thrice over a rich, vegetable-infused aromatic broth.',
  //   imageUrl: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&q=80&w=800',
  //   category: 'moroccan-cuisine'
  // }
];

export const COMPETITIONS: PortfolioItem[] = [
  {
    id: 'comp1',
    title: 'International Chocolate Cup 2025',
    description: 'Istanbul, Turkey — Awarded the Grand Prize Cup for excellence in chocolate architecture and innovation.',
    imageUrl: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=1000',
    category: 'competitions'
  },
  {
    id: 'comp2',
    title: 'Culinary Championship Tashkent',
    description: 'Uzbekistan — Gold Medal winner for the Largest Pastry Presentation on an international stage.',
    imageUrl: 'https://images.unsplash.com/photo-1530631673369-bc20fdb32ff8?auto=format&fit=crop&q=80&w=1000',
    category: 'competitions'
  },
  {
    id: 'comp3',
    title: 'CREMAI Artist Selection',
    description: 'Showcasing the intersection of traditional heritage and modern professional banquet logistics.',
    imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab752?auto=format&fit=crop&q=80&w=1000',
    category: 'competitions'
  }
];
