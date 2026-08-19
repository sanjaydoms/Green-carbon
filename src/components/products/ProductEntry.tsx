import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, MinusIcon, PlusIcon } from 'lucide-react';
import type { Product } from '../../types';

interface ProductEntryProps {
  product: Product;
  expanded: boolean;
  onToggle: () => void;
}

export function ProductEntry({ product, expanded, onToggle }: ProductEntryProps) {
  const panelId = `${product.id}-technical`;

  return (
    <article id={product.id} className="border-b border-ink/10">
      <div className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <h3 className="text-[30px] font-medium leading-none tracking-tightest text-ink lg:text-[38px]">
            {product.name}
          </h3>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-label text-moss">
            {product.grade}
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-label text-graphite">
            {product.category}
          </p>
        </div>

        <div className="lg:col-span-5">
          <p className="max-w-xl text-[16px] leading-relaxed text-ink/80">{product.positioning}</p>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
            {product.applications.map((application) =>
            <span
              key={application}
              className="font-mono text-[10px] uppercase tracking-label text-graphite">
              
                {application}
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-4">
          <dl className="divide-y divide-ink/10 border-y border-ink/10">
            {product.specs.slice(0, 3).map((spec) =>
            <div key={spec.label} className="flex items-baseline justify-between gap-6 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-label text-graphite">
                  {spec.label}
                </dt>
                <dd className="tabular text-right text-[14px] text-ink">{spec.value}</dd>
              </div>
            )}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={expanded}
              aria-controls={panelId}
              className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-label text-ink transition-colors duration-200 ease-out hover:text-moss">
              
              {expanded ?
              <MinusIcon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" /> :

              <PlusIcon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              }
              Technical data
            </button>
            <Link
              to={`/contact#data`}
              className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-label text-graphite transition-colors duration-200 ease-out hover:text-ink">
              
              Request enquiry
              <ArrowRightIcon
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true" />
              
            </Link>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded &&
        <motion.div
          id={panelId}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden">
          
            <div className="grid grid-cols-1 gap-10 border-t border-ink/10 bg-bone-dim px-6 py-10 lg:grid-cols-12 lg:px-10">
              <div className="lg:col-span-8">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">{product.name} published parameters</caption>
                  <tbody>
                    {product.specs.map((spec) =>
                  <tr key={spec.label} className="border-b border-ink/10">
                        <th
                      scope="row"
                      className="w-1/3 py-3.5 pr-6 text-[14px] font-medium text-ink">
                      
                          {spec.label}
                        </th>
                        <td className="tabular w-1/3 py-3.5 pr-6 text-[14px] text-ink/80">
                          {spec.value}
                        </td>
                        <td className="py-3.5 font-mono text-[10px] uppercase tracking-label text-graphite">
                          {spec.reference ?? ''}
                        </td>
                      </tr>
                  )}
                  </tbody>
                </table>
              </div>
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-label text-graphite">
                  Technical note
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-ink/75">
                  {product.technicalNote}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                  {product.performance.map((tag) =>
                <span
                  key={tag}
                  className="font-mono text-[10px] uppercase tracking-label text-moss">
                  
                      {tag}
                    </span>
                )}
                </div>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </article>);

}