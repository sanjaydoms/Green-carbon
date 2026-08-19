import type { BusinessArea } from '../types';

export const businessAreas: BusinessArea[] = [
{
  index: '01',
  id: 'carbon-materials',
  title: 'Carbon Materials',
  image: "/c3df5ca6-f40c-4ece-a6b1-e30ff06fbb21.jpg",
  description:
  'Reinforcing and semi-reinforcing furnace blacks classified to ASTM D1765, supplied to rubber and technical goods manufacturers who specify by property rather than by habit.',
  points: ['N330 · HAF', 'N550 · FEF', 'N660 · GPF'],
  cta: 'Carbon black grades',
  href: '/products?category=Carbon%20Black'
},
{
  index: '02',
  id: 'masterbatch',
  title: 'Masterbatch',
  image: "/7da3436f-9c0d-41b5-bd1b-b386fa3bd3bf.jpg",
  description:
  'Black and functional concentrates built around the carrier your line already runs, with dispersion assessed on pressed film against an agreed reference before release.',
  points: ['LLDPE & LDPE carriers', 'Additive systems', 'Custom development'],
  cta: 'Masterbatch programmes',
  href: '/products?category=Masterbatch'
},
{
  index: '03',
  id: 'circular-materials',
  title: 'Circular Materials',
  image: "/47153929-9676-4f8b-a26e-4db670c63bcf.jpg",
  description:
  'Four material streams recovered from end-of-life tyres, each released against its own measured analysis so circular content enters your compound as a specification, not a claim.',
  points: ['Recovered carbon black', 'Pyrolysis oil', 'Crumb rubber & steel'],
  cta: 'Circular streams',
  href: '/products?category=Circular%20Materials'
}];