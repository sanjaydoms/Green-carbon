import React from 'react';
import { Link } from 'react-router-dom';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';
import { TechLabel } from '../ui/TechLabel';
import { ActionLink } from '../ui/ActionLink';
import { applications } from '../../data/applications';

export function ApplicationsStrip() {
  return (
    <section className="border-t border-ink/10 bg-bone py-24 lg:py-32">
      <Shell>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <TechLabel index="04">Applications</TechLabel>
            <h2 className="mt-7 max-w-xl text-[34px] font-medium leading-[1.04] tracking-tightest text-ink lg:text-[44px]">
              Seven industries, each with its own limiting specification.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <ActionLink to="/applications">All applications</ActionLink>
          </Reveal>
        </div>
      </Shell>

      <Reveal className="mt-16">
        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 md:px-10 lg:px-16">
          {applications.map((application, index) =>
          <Link
            key={application.id}
            to={`/applications#${application.id}`}
            className="group w-[76vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[24vw]">
            
              <div className="overflow-hidden">
                <img
                src={application.image}
                alt={application.name}
                className="aspect-[3/2] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
              
              </div>
              <div className="mt-5 flex items-baseline justify-between border-t border-ink/10 pt-4">
                <h3 className="text-[20px] font-medium tracking-tightest text-ink transition-colors duration-200 ease-out group-hover:text-moss">
                  {application.name}
                </h3>
                <span className="tabular font-mono text-[10px] tracking-label text-graphite">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-graphite">
                {application.lede}
              </p>
            </Link>
          )}
        </div>
      </Reveal>
    </section>);

}