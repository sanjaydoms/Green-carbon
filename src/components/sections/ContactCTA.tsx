import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';

const actions = [
{ name: 'Talk to an expert', href: '/contact#expert', primary: true },
{ name: 'Request technical data', href: '/contact#data', primary: false },
{ name: 'Request a sample', href: '/contact#sample', primary: false }];


export function ContactCTA() {
  return (
    <section className="bg-charcoal py-28 lg:py-36">
      <Shell>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-label text-bone/45">
                <span className="mr-3 text-moss-light">10</span> Enquiries
              </p>
              <h2 className="mt-8 max-w-3xl text-[36px] font-medium leading-[1.02] tracking-tightest text-bone sm:text-[52px] lg:text-[64px]">
                Let’s engineer the right material for your application.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.06}>
              <div className="flex flex-col gap-3">
                {actions.map((action) =>
                <Link
                  key={action.name}
                  to={action.href}
                  className={`group flex items-center justify-between px-6 py-5 font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out ${
                  action.primary ?
                  'bg-bone text-ink hover:bg-moss-light' :
                  'border border-bone/25 text-bone hover:border-moss-light hover:text-moss-light'}`
                  }>
                  
                    {action.name}
                    <ArrowRightIcon
                    className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1"
                    strokeWidth={1.5}
                    aria-hidden="true" />
                  
                  </Link>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Shell>
    </section>);

}