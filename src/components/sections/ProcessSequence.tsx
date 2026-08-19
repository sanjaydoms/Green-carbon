import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';
import { TechLabel } from '../ui/TechLabel';
import { processStages } from '../../data/process';

interface ProcessSequenceProps {
  index?: string;
  tone?: 'light' | 'dark';
}

export function ProcessSequence({ index = '05', tone = 'light' }: ProcessSequenceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 60%']
  });
  const rawScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const lineScale = useSpring(rawScale, { stiffness: 120, damping: 30, mass: 0.4 });

  const dark = tone === 'dark';

  return (
    <section
      id="process"
      className={`border-t py-24 lg:py-32 ${
      dark ? 'border-bone/15 bg-charcoal' : 'border-ink/10 bg-bone-dim'}`
      }>
      
      <Shell>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <TechLabel index={index} tone={dark ? 'light' : 'dark'}>
                Technology
              </TechLabel>
              <h2
                className={`mt-7 max-w-md text-[34px] font-medium leading-[1.04] tracking-tightest lg:text-[44px] ${
                dark ? 'text-bone' : 'text-ink'}`
                }>
                
                Eight controlled stages between waste and specification.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.05}>
              <p
                className={`max-w-xl text-[16px] leading-relaxed ${
                dark ? 'text-bone/60' : 'text-graphite'}`
                }>
                
                Every stage exists to remove a variable. Feedstock is classified before it is
                reduced, reduction is screened before it is converted, and conversion is measured
                before anything is released. The specification is the output of the process, not a
                promise made ahead of it.
              </p>
            </Reveal>
          </div>
        </div>

        <div ref={ref} className="relative mt-20 pl-8 md:pl-14">
          <div
            className={`absolute left-0 top-0 h-full w-px md:left-[22px] ${
            dark ? 'bg-bone/15' : 'bg-ink/12'}`
            }
            aria-hidden="true" />
          
          <motion.div
            style={{ scaleY: lineScale, originY: 0 }}
            className="absolute left-0 top-0 h-full w-px bg-moss md:left-[22px]"
            aria-hidden="true" />
          

          <ol>
            {processStages.map((stage, stageIndex) =>
            <li
              key={stage.index}
              className={`border-t ${
              dark ? 'border-bone/15' : 'border-ink/10'} ${
              stageIndex === processStages.length - 1 ? 'border-b' : ''}`}>
              
                <Reveal delay={0.03}>
                  <div className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-baseline">
                    <div className="md:col-span-4">
                      <p
                      className={`tabular font-mono text-[11px] tracking-label ${
                      dark ? 'text-moss-light' : 'text-moss'}`
                      }>
                      
                        {stage.index}
                      </p>
                      <h3
                      className={`mt-3 text-[24px] font-medium leading-tight tracking-tightest lg:text-[30px] ${
                      dark ? 'text-bone' : 'text-ink'}`
                      }>
                      
                        {stage.name}
                      </h3>
                    </div>
                    <p
                    className={`text-[15px] leading-relaxed md:col-span-6 ${
                    dark ? 'text-bone/60' : 'text-graphite'}`
                    }>
                    
                      {stage.detail}
                    </p>
                    <p
                    className={`font-mono text-[10px] uppercase tracking-label md:col-span-2 md:text-right ${
                    dark ? 'text-bone/40' : 'text-graphite'}`
                    }>
                    
                      {stage.control}
                    </p>
                  </div>
                </Reveal>
              </li>
            )}
          </ol>
        </div>
      </Shell>
    </section>);

}