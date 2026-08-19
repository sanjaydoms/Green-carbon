import React, { useState } from 'react';
import { PageHeader } from '../components/sections/PageHeader';
import { Shell } from '../components/ui/Shell';
import { Reveal } from '../components/ui/Reveal';
import { ContactCTA } from '../components/sections/ContactCTA';
import { news, newsCategories } from '../data/news';
import type { NewsItem } from '../types';

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export function News() {
  const [category, setCategory] = useState<NewsItem['category'] | 'All'>('All');

  const items = category === 'All' ? news : news.filter((item) => item.category === category);
  const [lead, ...rest] = items;

  return (
    <>
      <PageHeader
        label="News"
        title="Notes from the group and the laboratory."
        lede="Technical notes, group developments and industry commentary — written for the people who have to make the material work." />
      

      <section className="border-t border-ink/10 bg-bone pb-24">
        <Shell>
          <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-ink/10 py-6">
            {newsCategories.map((option) =>
            <button
              key={option}
              type="button"
              onClick={() => setCategory(option)}
              aria-pressed={category === option}
              className={`font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out ${
              category === option ? 'text-ink' : 'text-graphite hover:text-ink'}`
              }>
              
                {option}
              </button>
            )}
          </div>

          {!lead ?
          <div className="py-24 text-center">
              <p className="text-[24px] font-medium tracking-tightest text-ink">
                Nothing published in this category yet.
              </p>
            </div> :

          <>
              <Reveal className="border-b border-ink/10 py-14">
                <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                  {lead.image &&
                <div className="overflow-hidden lg:col-span-7">
                      <img
                    src={lead.image}
                    alt=""
                    className="aspect-[3/2] w-full object-cover" />
                  
                    </div>
                }
                  <div className={lead.image ? 'lg:col-span-5' : 'lg:col-span-8'}>
                    <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-label">
                      <span className="text-moss">{lead.category}</span>
                      <span className="tabular text-graphite">{formatDate(lead.date)}</span>
                    </div>
                    <h2 className="mt-6 max-w-xl text-[32px] font-medium leading-[1.06] tracking-tightest text-ink lg:text-[42px]">
                      {lead.title}
                    </h2>
                    <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-graphite">
                      {lead.excerpt}
                    </p>
                  </div>
                </article>
              </Reveal>

              <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((item, index) =>
              <Reveal key={item.id} delay={index * 0.04} className="h-full">
                    <article className="flex h-full flex-col border-b border-ink/10 py-10">
                      {item.image &&
                  <div className="mb-6 overflow-hidden">
                          <img
                      src={item.image}
                      alt=""
                      className="aspect-[3/2] w-full object-cover" />
                    
                        </div>
                  }
                      <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-label">
                        <span className="text-moss">{item.category}</span>
                        <span className="tabular text-graphite">{formatDate(item.date)}</span>
                      </div>
                      <h3 className="mt-5 text-[22px] font-medium leading-tight tracking-tightest text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-[15px] leading-relaxed text-graphite">
                        {item.excerpt}
                      </p>
                    </article>
                  </Reveal>
              )}
              </div>
            </>
          }
        </Shell>
      </section>

      <ContactCTA />
    </>);

}