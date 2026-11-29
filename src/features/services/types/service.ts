export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  hi: {
    name: string;
    description: string;
  };
}

export interface ServiceLocaleContent {
  title: string;
  shortDescription: string;
  description: string;
  cardLabel?: string;
  cardSublabel?: string;
  benefits?: string[];
  documents?: string[];
  faqs?: { question: string; answer: string }[];
}

export interface Service {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  shortDescription: string;
  category: string;
  featured: boolean;
  description: string;
  cardLabel?: string;
  cardSublabel?: string;
  benefits?: string[];
  documents?: string[];
  faqs?: { question: string; answer: string }[];
  hi: ServiceLocaleContent;
}
