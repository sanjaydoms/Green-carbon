import React from 'react';
import { Link } from 'react-router-dom';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';
import { TechLabel } from '../ui/TechLabel';
import { ActionLink } from '../ui/ActionLink';
import { news } from '../../data/news';

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export function NewsPreview() {
  const items = news.filter((item) => item.image).slice(0, 3);

  return (
    <section className="border-t border-ink/10 bg-bone-dim py-24 lg:py-32">
      <Shell>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <TechLabel index="09">News</TechLabel>
            <h2 className="mt-7 max-w-xl text-[34px] font-medium leading-[1.04] tracking-tightest text-ink lg:text-[44px]">
              From the group and the laboratory.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <ActionLink to="/news">All news</ActionLink>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
          {items.map((item, index) =>
          <Reveal key={item.id} delay={index * 0.05} className="h-full">
              <Link to="/news" className="group flex h-full flex-col">
                <div className="overflow-hidden">
                  <img
                  src={item.image}
                  alt=""
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 font-mono text-[10px] uppercase tracking-label text-graphite">
                  <span className="text-moss">{item.category}</span>
                  <span className="tabular">{formatDate(item.date)}</span>
                </div>
                <h3 className="mt-5 text-[22px] font-medium leading-tight tracking-tightest text-ink transition-colors duration-200 ease-out group-hover:text-moss">
                  {item.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-graphite">{item.excerpt}</p>
              </Link>
            </Reveal>
          )}
        </div>
      </Shell>
    </section>);

}