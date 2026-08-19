import React from 'react';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';
import { TechLabel } from '../ui/TechLabel';

interface PageHeaderProps {
  label: string;
  title: string;
  lede: string;
  meta?: Array<{label: string;value: string;}>;
}

export function PageHeader({ label, title, lede, meta }: PageHeaderProps) {
  return (
    <section className="bg-bone pb-16 pt-40 lg:pb-20 lg:pt-48">
      <Shell>
        <Reveal>
          <TechLabel>{label}</TechLabel>
          <h1 className="mt-8 max-w-4xl text-[42px] font-medium leading-[0.98] tracking-tightest text-ink sm:text-[58px] lg:text-[76px]">
            {title}
          </h1>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-ink/10 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.05}>
              <p className="max-w-xl text-[17px] leading-relaxed text-graphite">{lede}</p>
            </Reveal>
          </div>
          {meta &&
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
              <Reveal delay={0.08}>
                <dl className="grid grid-cols-2 gap-8">
                  {meta.map((item) =>
                <div key={item.label}>
                      <dt className="font-mono text-[10px] uppercase tracking-label text-graphite">
                        {item.label}
                      </dt>
                      <dd className="tabular mt-3 text-[24px] font-medium tracking-tightest text-ink">
                        {item.value}
                      </dd>
                    </div>
                )}
                </dl>
              </Reveal>
            </div>
          }
        </div>
      </Shell>
    </section>);

}