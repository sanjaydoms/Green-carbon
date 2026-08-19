import React from 'react';
import { Link } from 'react-router-dom';
import { Shell } from '../ui/Shell';
import { TechLabel } from '../ui/TechLabel';

const columns = [
{
  label: 'Materials',
  links: [
  { name: 'Carbon Black', href: '/products?category=Carbon%20Black' },
  { name: 'Masterbatch', href: '/products?category=Masterbatch' },
  { name: 'Circular Materials', href: '/products?category=Circular%20Materials' },
  { name: 'Full catalogue', href: '/products' }]

},
{
  label: 'Applications',
  links: [
  { name: 'Plastics', href: '/applications#plastics' },
  { name: 'Rubber', href: '/applications#rubber' },
  { name: 'Automotive', href: '/applications#automotive' },
  { name: 'All applications', href: '/applications' }]

},
{
  label: 'Group',
  links: [
  { name: 'Technology', href: '/technology' },
  { name: 'Sustainability', href: '/sustainability' },
  { name: 'About', href: '/about' },
  { name: 'News', href: '/news' }]

},
{
  label: 'Enquiries',
  links: [
  { name: 'Talk to an expert', href: '/contact#expert' },
  { name: 'Request technical data', href: '/contact#data' },
  { name: 'Request a sample', href: '/contact#sample' },
  { name: 'Contact', href: '/contact' }]

}];


export function Footer() {
  return (
    <footer className="bg-ink pb-10 pt-24 text-bone">
      <Shell>
        <div className="grid grid-cols-1 gap-14 border-t border-bone/15 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[19px] font-semibold uppercase tracking-[0.02em] text-bone">
              Finster
            </p>
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-bone/55">
              Carbon black, masterbatch and circular materials engineered for modern manufacturing.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:col-span-8">
            {columns.map((column) =>
            <div key={column.label}>
                <TechLabel tone="light">{column.label}</TechLabel>
                <ul className="mt-6 space-y-3">
                  {column.links.map((link) =>
                <li key={link.name}>
                      <Link
                    to={link.href}
                    className="text-[14px] text-bone/70 transition-colors duration-200 ease-out hover:text-moss-light">
                    
                        {link.name}
                      </Link>
                    </li>
                )}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-bone/15 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-label text-bone/40">
            © {new Date().getFullYear()} Finster Group — Advanced materials & circular manufacturing
          </p>
          <p className="max-w-lg font-mono text-[10px] uppercase leading-relaxed tracking-label text-bone/40">
            Published specifications are traceable to standard classification. Batch-specific values
            are confirmed on the certificate of analysis.
          </p>
        </div>
      </Shell>
    </footer>);

}