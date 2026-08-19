import React from 'react';
import { motion } from 'framer-motion';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';
import { TechLabel } from '../ui/TechLabel';
import { ActionLink } from '../ui/ActionLink';
import { businessAreas } from '../../data/businessAreas';

export function BusinessAreas() {
  return (
    <section id="business-areas" className="border-t border-ink/10 bg-bone-dim">
      <Shell>
        <div className="flex flex-col gap-4 py-16 md:flex-row md:items-end md:justify-between">
          <TechLabel index="02">Business areas</TechLabel>
          <p className="max-w-sm text-[15px] leading-relaxed text-graphite">
            Three divisions, one specification discipline.
          </p>
        </div>
      </Shell>

      {businessAreas.map((area, index) =>
      <article
        key={area.id}
        id={area.id}
        className={`border-t border-ink/10 ${index === 2 ? 'border-b' : ''}`}>
        
          <Shell>
            <div
            className={`grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28 ${
            index % 2 === 1 ? '' : ''}`
            }>
            
              <div
              className={`lg:col-span-5 ${
              index % 2 === 1 ? 'lg:order-2 lg:col-start-8' : ''}`
              }>
              
                <Reveal className="overflow-hidden">
                  <motion.img
                  src={area.image}
                  alt={area.title}
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
                  className="aspect-[4/5] w-full object-cover" />
                
                </Reveal>
              </div>

              <div
              className={`lg:col-span-6 ${
              index % 2 === 1 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`
              }>
              
                <Reveal>
                  <p className="tabular font-mono text-[11px] tracking-label text-moss">
                    {area.index}
                  </p>
                  <h2 className="mt-6 text-[42px] font-medium leading-[0.98] tracking-tightest text-ink sm:text-[56px] lg:text-[68px]">
                    {area.title}
                  </h2>
                  <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-graphite">
                    {area.description}
                  </p>
                  <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
                    {area.points.map((point) =>
                  <li
                    key={point}
                    className="py-3.5 font-mono text-[11px] uppercase tracking-label text-ink/70">
                    
                        {point}
                      </li>
                  )}
                  </ul>
                  <ActionLink to={area.href} className="mt-10">
                    {area.cta}
                  </ActionLink>
                </Reveal>
              </div>
            </div>
          </Shell>
        </article>
      )}
    </section>);

}