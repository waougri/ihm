
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'moroccan-pastry' | 'moroccan-cuisine' | 'competitions';
}

export interface SectionContent {
  id: string;
  title: string;
  subtitle: string;
  items: PortfolioItem[];
}
