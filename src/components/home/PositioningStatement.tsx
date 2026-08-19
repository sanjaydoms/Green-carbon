import React from 'react';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';
import { TechLabel } from '../ui/TechLabel';
import { ActionLink } from '../ui/ActionLink';

const figures = [
{ value: '3', label: 'Material divisions' },
{ value: '4', label: 'Recovered streams' },
{ value: '7', label: 'Industry applications' },
{ value: '8', label: 'Process stages' }];


export function PositioningStatement() {
  return (
    <section className="bg-bone py-28 lg:py-40">
      <Shell>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <Reveal>
              <TechLabel index="01">The group</TechLabel>
            </Reveal>
          </div>

          <div className="lg:col-span-9">
            <Reveal>
              <p className="max-w-4xl text-[28px] font-normal leading-[1.22] tracking-tightest text-ink sm:text-[38px] lg:text-[46px]">
                Carbon black, masterbatch and circular materials engineered for modern
                manufacturing.
              </p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-10 border-t border-ink/10 pt-10 md:grid-cols-2">
              <Reveal delay={0.05}>
                <p className="max-w-md text-[16px] leading-relaxed text-graphite">
                  FINSTER operates across three material divisions and one shared discipline: making
                  a material behave the same way on the tenth lot as it did on the first. Grades are
                  selected against the property that governs service life, not against a catalogue.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-md text-[16px] leading-relaxed text-graphite">
                  Our circular programme takes end-of-life tyres and returns four industrial streams
                  to the value chain. Each is released against its own measured analysis, so recycled
                  content arrives as a specification rather than a statement of intent.
                </p>
                <ActionLink to="/about" className="mt-8">
                  About the group
                </ActionLink>
              </Reveal>
            </div>

            <div className="mt-20 grid grid-cols-2 gap-y-10 border-t border-ink/10 pt-10 md:grid-cols-4">
              {figures.map((figure, index) =>
              <Reveal key={figure.label} delay={index * 0.05}>
                  <p className="tabular text-[52px] font-medium leading-none tracking-tightest text-ink lg:text-[64px]">
                    {figure.value}
                  </p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-label text-graphite">
                    {figure.label}
                  </p>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </Shell>
    </section>);

}