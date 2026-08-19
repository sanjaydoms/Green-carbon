import type { NewsItem } from '../types';

export const newsCategories: Array<NewsItem['category'] | 'All'> = [
'All',
'Company',
'Technology',
'Sustainability',
'Industry',
'Events'];


export const news: NewsItem[] = [
{
  id: 'release-testing',
  category: 'Technology',
  title: 'Why we report measured lot data instead of nominal typicals',
  excerpt:
  'A short note on release testing, and why a certificate of analysis is more useful to a formulator than a published typical value.',
  date: '2026-07-28',
  image: "/03bbd23e-7da8-49d0-812d-de03d8b38701.jpg"
},
{
  id: 'group-profile',
  category: 'Company',
  title: 'FINSTER consolidates its materials businesses under one group brand',
  excerpt:
  'Carbon materials, masterbatch and circular streams now operate as a single commercial and technical organisation.',
  date: '2026-07-12',
  image: "/63a63491-aea5-4b6d-b2d7-a1abfe1fdaf2.jpg"
},
{
  id: 'packaging-logistics',
  category: 'Industry',
  title: 'Packaging formats and what they cost you downstream',
  excerpt:
  'Sacks, bulk bags or bulk — the handling decision that quietly sets your material losses and changeover time.',
  date: '2026-06-30',
  image: "/cc5d1949-8db8-4adf-b655-3205deecbef6.jpg"
},
{
  id: 'rcb-substitution',
  category: 'Sustainability',
  title: 'Substitution trials: establishing a working level for recovered carbon black',
  excerpt:
  'How we run staged compound trials to find the substitution level a formulation can actually carry.',
  date: '2026-06-11'
},
{
  id: 'technical-sessions',
  category: 'Events',
  title: 'Technical sessions with converting teams — autumn schedule',
  excerpt:
  'Working sessions on dispersion assessment, let-down setting and circular content documentation.',
  date: '2026-05-22'
},
{
  id: 'carrier-selection',
  category: 'Technology',
  title: 'Carrier selection for downgauged film',
  excerpt:
  'Where gel count becomes the limiting specification, and what that means for carrier and filtration choices.',
  date: '2026-05-04'
}];