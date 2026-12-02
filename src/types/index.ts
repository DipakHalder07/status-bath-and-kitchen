export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  price: number;
  mrp: number;
  discount: string;
  image: string;
  gallery?: string[];
  description?: string;
  features?: string[];
  specifications?: Record<string, string>;
  finish?: string;
  warranty?: string;
  material?: string;
  color?: string;
  dimensions?: string;
  rating?: number;
  reviews?: number;
  tag?: string;
  badge?: string;
  inStock?: boolean;
  leadTime?: string;
}

export interface CareService {
  id: string;
  step?: string;
  title: string;
  description: string;
  icon: string;
  tag: string;
  cta?: string;
}

export interface CategoryTab {
  tabName: string;
  aliases?: string[];
  items: {
    name: string;
    subtitle?: string;
    image: string;
    link: string;
  }[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface MegaMenuItem {
  id: string;
  title: string;
  subsections: {
    name: string;
    items: {
      name: string;
      image: string;
    }[];
  }[];
}
