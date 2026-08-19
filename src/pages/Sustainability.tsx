import React from 'react';
import { PageHeader } from '../components/sections/PageHeader';
import { Shell } from '../components/ui/Shell';
import { Reveal } from '../components/ui/Reveal';
import { TechLabel } from '../components/ui/TechLabel';
import { ActionLink } from '../components/ui/ActionLink';
import { CircularityFlow } from '../components/sections/CircularityFlow';
import { ContactCTA } from '../components/sections/ContactCTA';

const commitments = [
{
  name: 'Material first',
  detail:
  'Circularity is engineered into the product, not added to the report. If a recovered stream cannot hold a specification, it does not leave the plant.'
},
{
  name: 'Verified before published',
  detail:
  'Recovery rates, diversion volumes and emissions figures are only published once measured and independently verifiable. Until then, we say nothing.'
},
{
  name: 'Documented for your audit',
  detail:
  'Circular content arrives with lot documentation, so it can be carried into your own reporting without a separate exercise.'
}];


export function Sustainability() {
  return (
    <>
      <PageHeader
        label="Sustainability"
        title="Circularity that survives a specification review."
        lede="End-of-life tyres are not waste with a story attached — they are a feedstock with four usable outputs. Our job is to make each one behave predictably enough to be specified by an engineer." />
      

      <CircularityFlow index="—" />

      <section className="border-t border-ink/10 bg-bone py-24 lg:py-32">
        <Shell>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <Reveal>
                <TechLabel>Our position</TechLabel>
                <h2 className="mt-7 max-w-sm text-[34px] font-medium leading-[1.04] tracking-tightest text-ink lg:text-[44px]">
                  Three commitments we can be held to.
                </h2>
                <ActionLink to="/contact#data" className="mt-10">
                  Request circular documentation
                </ActionLink>
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <ol className="border-t border-ink/15">
                {commitments.map((commitment, index) =>
                <li key={commitment.name} className="border-b border-ink/10">
                    <Reveal delay={index * 0.05}>
                      <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12">
                        <div className="md:col-span-4">
                          <p className="tabular font-mono text-[11px] tracking-label text-moss">
                            {String(index + 1).padStart(2, '0')}
                          </p>
                          <h3 className="mt-3 text-[22px] font-medium leading-tight tracking-tightest text-ink">
                            {commitment.name}
                          </h3>
                        </div>
                        <p className="text-[15px] leading-relaxed text-graphite md:col-span-8">
                          {commitment.detail}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                )}
              </ol>
            </div>
          </div>
        </Shell>
      </section>

      <ContactCTA />
    </>);

}