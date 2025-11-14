
export enum Page {
  Home,
  Services,
  Projects,
  About,
  Blog,
  Contact,
  FAQ,
  Testimonials
}

export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  faq: { question: string; answer: string }[];
  imageUrl: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  images: string[];
  coverImage: string;
}

export interface Comment {
  id: number;
  author: string;
  text: string;
  timestamp: string;
  replies?: Comment[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  comments: Comment[];
}

export interface Testimonial {
  id: string;
  author: string;
  company: string;
  quote: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
