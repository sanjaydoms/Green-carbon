import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
import { TechLabel } from '../ui/TechLabel';

interface Column {
  label: string;
  category: string;
  lead: {name: string;id: string;};
  items: Array<{name: string;id: string;}>;
}

const columns: Column[] = [
{
  label: 'Carbon Materials',
  category: 'Carbon Black',
  lead: { name: 'Carbon Black', id: '' },
  items: [
  { name: 'N330', id: 'n330' },
  { name: 'N550', id: 'n550' },
  { name: 'N660', id: 'n660' }]

},
{
  label: 'Masterbatch',
  category: 'Masterbatch',
  lead: { name: 'Black Masterbatch', id: 'black-masterbatch' },
  items: [
  { name: 'LLDPE', id: 'lldpe-carrier' },
  { name: 'LDPE', id: 'ldpe-carrier' },
  { name: 'Virgin LLDPE', id: 'virgin-lldpe' },
  { name: 'Additives', id: 'additives' },
  { name: 'Custom Solutions', id: 'custom-solutions' }]

},
{
  label: 'Circular Materials',
  category: 'Circular Materials',
  lead: { name: 'Recovered Carbon Black', id: 'rcb' },
  items: [
  { name: 'Tyre Pyrolysis Oil', id: 'tpo' },
  { name: 'Crumb Rubber', id: 'crumb-rubber' },
  { name: 'Recovered Steel', id: 'recovered-steel' }]

}];


function href(category: string, id: string) {
  const base = `/products?category=${encodeURIComponent(category)}`;
  return id ? `${base}&product=${id}` : base;
}

interface ProductsMegaMenuProps {
  onNavigate: () => void;
}

export function ProductsMegaMenu({ onNavigate }: ProductsMegaMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
      className="absolute left-0 right-0 top-full border-t border-ink/10 bg-bone">
      
      <div className="mx-auto grid w-full max-w-shell grid-cols-1 gap-x-12 px-6 py-14 md:grid-cols-2 md:px-10 lg:grid-cols-4 lg:px-16">
        {columns.map((column) =>
        <div key={column.label} className="border-t border-ink/10 pt-5">
            <TechLabel>{column.label}</TechLabel>
            <ul className="mt-6 space-y-3">
              <li>
                <Link
                to={href(column.category, column.lead.id)}
                onClick={onNavigate}
                className="block text-[22px] font-medium leading-tight tracking-tightest text-ink transition-colors duration-200 ease-out hover:text-moss">
                
                  {column.lead.name}
                </Link>
              </li>
              {column.items.map((item) =>
            <li key={item.id}>
                  <Link
                to={href(column.category, item.id)}
                onClick={onNavigate}
                className="block text-[15px] text-graphite transition-colors duration-200 ease-out hover:text-ink">
                
                    {item.name}
                  </Link>
                </li>
            )}
            </ul>
          </div>
        )}

        <div className="mt-10 border-t border-ink/10 pt-5 lg:mt-0">
          <TechLabel>Catalogue</TechLabel>
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-graphite">
            Filter the full materials catalogue by grade, application and performance, or send a
            specification and we will come back with the shortlist.
          </p>
          <Link
            to="/products"
            onClick={onNavigate}
            className="group mt-8 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-label text-ink transition-colors duration-200 ease-out hover:text-moss">
            
            Materials catalogue
            <ArrowRightIcon
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1"
              strokeWidth={1.5}
              aria-hidden="true" />
            
          </Link>
        </div>
      </div>
    </motion.div>);

}