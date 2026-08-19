import React from 'react';
import { PageHeader } from '../components/sections/PageHeader';
import { Shell } from '../components/ui/Shell';
import { Reveal } from '../components/ui/Reveal';
import { TechLabel } from '../components/ui/TechLabel';
import { ProcessSequence } from '../components/sections/ProcessSequence';
import { TechnicalSpecs } from '../components/sections/TechnicalSpecs';
import { ContactCTA } from '../components/sections/ContactCTA';
import { recoveryOutputs } from '../data/recovery';

const disciplines = [
{
  name: 'Classification before conversion',
  detail:
  'Nothing enters a reactor or a mixer until it has been classified. Unknown input is the most expensive variable in the plant.'
},
{
  name: 'Measurement at the point of release',
  detail:
  'Lots are characterised at release rather than estimated from process history, and the result travels with the material.'
},
{
  name: 'Dispersion as a controlled property',
  detail:
  'For concentrates, dispersion is assessed on pressed film against an agreed reference — not inferred from loading level.'
}];


export function Technology() {
  return (
    <>
      <PageHeader
        label="Technology"
        title="The specification is an output of the process."
        lede="Our plants are organised as a sequence of controls rather than a sequence of machines. Each stage removes one variable, so what reaches your line has been narrowed deliberately rather than accepted by default."
        meta={[
        { label: 'Process stages', value: '8' },
        { label: 'Recovered streams', value: '4' }]
        } />
      

      <section className="border-t border-ink/10 bg-bone pb-24">
        <Shell>
          <div className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-3">
            {disciplines.map((discipline, index) =>
            <Reveal key={discipline.name} delay={index * 0.05}>
                <div className="border-t border-ink/15 pt-6">
                  <p className="tabular font-mono text-[11px] tracking-label text-moss">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-5 max-w-xs text-[24px] font-medium leading-tight tracking-tightest text-ink">
                    {discipline.name}
                  </h2>
                  <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-graphite">
                    {discipline.detail}
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </Shell>
      </section>

      <ProcessSequence index="—" tone="dark" />

      <section className="border-t border-ink/10 bg-bone py-24 lg:py-32">
        <Shell>
          <Reveal>
            <TechLabel>Output streams</TechLabel>
            <h2 className="mt-7 max-w-2xl text-[34px] font-medium leading-[1.04] tracking-tightest text-ink lg:text-[44px]">
              One input, four industrial materials.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-px border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {recoveryOutputs.map((output, index) =>
            <Reveal key={output.name} delay={index * 0.04} className="h-full">
                <div className="flex h-full flex-col border-b border-ink/10 py-8 pr-8 lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <p className="tabular font-mono text-[11px] text-moss">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-5 text-[22px] font-medium leading-tight tracking-tightest text-ink">
                    {output.name}
                  </h3>
                  <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-graphite">
                    {output.detail}
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </Shell>
      </section>

      <TechnicalSpecs index="—" />
      <ContactCTA />
    </>);

}