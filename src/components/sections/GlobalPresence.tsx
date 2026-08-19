import React from 'react';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';
import { TechLabel } from '../ui/TechLabel';
import { ActionLink } from '../ui/ActionLink';
import { MAP_COLS, MAP_ROWS, mapRows, networkFunctions } from '../../data/worldMap';

function DotMap() {
  const dots: Array<{x: number;y: number;}> = [];
  mapRows.forEach(([row, ranges]) => {
    ranges.forEach(([from, to]) => {
      for (let col = from; col <= to; col += 1) {
        dots.push({ x: col, y: row });
      }
    });
  });

  return (
    <svg
      viewBox={`0 0 ${MAP_COLS * 10} ${MAP_ROWS * 10}`}
      className="h-auto w-full"
      role="img"
      aria-label="Stylised world map indicating the geographic scope of the FINSTER network">
      
      {dots.map((dot) =>
      <circle
        key={`${dot.x}-${dot.y}`}
        cx={dot.x * 10 + 5}
        cy={dot.y * 10 + 5}
        r={1.7}
        fill="#0C0C0B"
        opacity={0.28} />

      )}
    </svg>);

}

export function GlobalPresence() {
  return (
    <section id="network" className="border-t border-ink/10 bg-bone py-24 lg:py-32">
      <Shell>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <TechLabel index="08">Global presence</TechLabel>
              <h2 className="mt-7 max-w-sm text-[34px] font-medium leading-[1.04] tracking-tightest text-ink lg:text-[44px]">
                A network described by function, not by claim.
              </h2>
              <p className="mt-8 max-w-sm text-[16px] leading-relaxed text-graphite">
                The FINSTER network is organised around four functions. Individual sites are
                published only once verified, so no location is plotted on this map until it is
                confirmed.
              </p>
              <ActionLink to="/contact#expert" className="mt-10">
                Request network details
              </ActionLink>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.05}>
              <div className="border border-ink/10 bg-bone-dim p-8 lg:p-12">
                <DotMap />
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-px border-t border-ink/10 sm:grid-cols-2">
              {networkFunctions.map((fn, index) =>
              <Reveal key={fn.id} delay={index * 0.04}>
                  <div className="flex h-full flex-col border-b border-ink/10 py-7 pr-8">
                    <div className="flex items-center gap-3">
                      <span className="block h-[7px] w-[7px] bg-moss" aria-hidden="true" />
                      <h3 className="text-[18px] font-medium tracking-tightest text-ink">
                        {fn.name}
                      </h3>
                    </div>
                    <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-graphite">
                      {fn.role}
                    </p>
                    <p className="mt-auto pt-6 font-mono text-[10px] uppercase tracking-label text-graphite/70">
                      Sites pending verification
                    </p>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </Shell>
    </section>);

}