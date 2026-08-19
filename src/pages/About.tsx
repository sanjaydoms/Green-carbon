import React from 'react';
import { PageHeader } from '../components/sections/PageHeader';
import { Shell } from '../components/ui/Shell';
import { Reveal } from '../components/ui/Reveal';
import { TechLabel } from '../components/ui/TechLabel';
import { GlobalPresence } from '../components/sections/GlobalPresence';
import { ContactCTA } from '../components/sections/ContactCTA';

const principles = [
{
  name: 'We specify by property',
  detail:
  'Grade selection starts with the property that governs service life in your part, then works back to the material.'
},
{
  name: 'We publish only what is traceable',
  detail:
  'A figure appears on this site only if it is traceable to a standard classification or a measured lot analysis.'
},
{
  name: 'We industrialise in stages',
  detail:
  'Development moves through laboratory, sample and line trial with agreed exit criteria at each step.'
},
{
  name: 'We hold one specification across supply',
  detail:
  'Concentrate, carrier polymer and circular content are supplied together so the line runs against a single agreed window.'
}];


export function About() {
  return (
    <>
      <PageHeader
        label="About the group"
        title="An engineering group organised around one discipline."
        lede="FINSTER brings carbon materials, masterbatch and circular manufacturing under one technical and commercial organisation. The shared discipline is consistency: making a material behave the same way on the tenth lot as it did on the first."
        meta={[
        { label: 'Divisions', value: '3' },
        { label: 'Network functions', value: '4' }]
        } />
      

      <section className="border-t border-ink/10 bg-bone-dim py-24 lg:py-32">
        <Shell>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <Reveal>
                <TechLabel>Principles</TechLabel>
              </Reveal>
            </div>
            <div className="lg:col-span-9">
              <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
                {principles.map((principle, index) =>
                <Reveal key={principle.name} delay={index * 0.04}>
                    <div className="border-t border-ink/15 pt-6">
                      <p className="tabular font-mono text-[11px] tracking-label text-moss">
                        {String(index + 1).padStart(2, '0')}
                      </p>
                      <h2 className="mt-5 max-w-sm text-[26px] font-medium leading-tight tracking-tightest text-ink">
                        {principle.name}
                      </h2>
                      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-graphite">
                        {principle.detail}
                      </p>
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </Shell>
      </section>

      <GlobalPresence />
      <ContactCTA />
    </>);

}