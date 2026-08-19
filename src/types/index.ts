export type ProductCategory = 'Carbon Black' | 'Masterbatch' | 'Circular Materials';

export interface Spec {
  label: string;
  value: string;
  reference?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  grade: string;
  positioning: string;
  applications: string[];
  performance: string[];
  specs: Spec[];
  technicalNote: string;
}

export interface Application {
  id: string;
  name: string;
  image: string;
  lede: string;
  body: string;
  materials: string[];
  requirements: string[];
}

export interface BusinessArea {
  index: string;
  id: string;
  title: string;
  image: string;
  description: string;
  points: string[];
  cta: string;
  href: string;
}

export interface RecoveryFrame {
  id: string;
  label: string;
  step: string;
  image: string;
  caption: string;
}

export interface ProcessStage {
  index: string;
  name: string;
  detail: string;
  control: string;
}

export interface NewsItem {
  id: string;
  category: 'Company' | 'Technology' | 'Sustainability' | 'Industry' | 'Events';
  title: string;
  excerpt: string;
  date: string;
  image?: string;
}