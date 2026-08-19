import React from 'react';
import { motion } from 'framer-motion';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';
import { ActionLink } from '../ui/ActionLink';

const SUSTAINABILITY_IMAGE = "/e16ed4c5-986d-45d1-b8a7-aa4ec83f032e.jpg";


const loop = [
{ name: 'Collection', detail: 'End-of-life tyres consolidated from verified collection partners.' },
{ name: 'Processing', detail: 'Mechanical separation of rubber, steel and textile fractions.' },
{ name: 'Pyrolysis', detail: 'Thermal conversion of the rubber fraction without oxygen.' },
{ name: 'Recovery', detail: 'Solid, liquid and gas streams collected separately.' },
{ name: 'Refinement', detail: 'Streams conditioned to a working industrial specification.' },
{ name: 'Industrial application', detail: 'Material re-enters compounds, films, pipe and mechanical goods.' }];


interface CircularityFlowProps {
  index?: string;
}

export function CircularityFlow({ index = '07' }: CircularityFlowProps) {
  return (
    <section id="circularity" className="bg-ink">
      <div className="relative h-[52vh] min-h-[340px] w-full overflow-hidden">
        <img
          src={SUSTAINABILITY_IMAGE}
          alt="Pyrolysis plant vessels and pipework at dusk"
          className="absolute inset-0 h-full w-full object-cover" />
        
        <div className="absolute inset-0 bg-ink/60" aria-hidden="true" />
        <Shell className="relative flex h-full flex-col justify-end pb-14">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-label text-bone/50">
              <span className="mr-3 text-moss-light">{index}</span> Sustainability
            </p>
            <h2 className="mt-7 max-w-3xl text-[34px] font-medium leading-[1.02] tracking-tightest text-bone sm:text-[48px] lg:text-[60px]">
              Circularity, built into the material.
            </h2>
          </Reveal>
        </Shell>
      </div>

      <Shell className="py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-[16px] leading-relaxed text-bone/60">
                Circularity only means something when it survives a specification review. Our loop is
                closed at the material level: each recovered stream is characterised, documented and
                released on its own measured analysis. Where a figure has not been verified, we
                publish nothing in its place.
              </p>
              <ActionLink to="/sustainability" tone="light" className="mt-10">
                Sustainability approach
              </ActionLink>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="relative border-t border-bone/20">
              {loop.map((step, stepIndex) =>
              <li key={step.name} className="border-b border-bone/15">
                  <Reveal delay={stepIndex * 0.04}>
                    <div className="flex items-baseline gap-6 py-6">
                      <span className="tabular font-mono text-[11px] text-moss-light">
                        {String(stepIndex + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1">
                        <h3 className="text-[22px] font-medium leading-tight tracking-tightest text-bone">
                          {step.name}
                        </h3>
                        <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-bone/55">
                          {step.detail}
                        </p>
                      </div>
                      <motion.span
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                      style={{ originX: 0 }}
                      className="hidden h-px w-16 bg-bone/25 sm:block"
                      aria-hidden="true" />
                    
                    </div>
                  </Reveal>
                </li>
              )}
            </ol>
            <Reveal>
              <p className="mt-8 max-w-lg font-mono text-[10px] uppercase leading-relaxed tracking-label text-bone/40">
                No recovery, emissions or diversion figure is published on this site until it has been
                measured and verified.
              </p>
            </Reveal>
          </div>
        </div>
      </Shell>
    </section>);

}