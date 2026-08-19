import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageHeader } from '../components/sections/PageHeader';
import { Shell } from '../components/ui/Shell';
import { Reveal } from '../components/ui/Reveal';
import { ActionLink } from '../components/ui/ActionLink';
import { ContactCTA } from '../components/sections/ContactCTA';
import { applications } from '../data/applications';

export function Applications() {
  return (
    <>
      <PageHeader
        label="Applications"
        title="Every industry has one limiting specification."
        lede="We work backwards from the property that decides whether a part passes: dispersion, abrasion, gel count, weathering. The grade follows from that, and never the other way around."
        meta={[
        { label: 'Industries', value: String(applications.length) },
        { label: 'Material streams', value: '13' }]
        } />
      

      <nav aria-label="Applications" className="border-y border-ink/10 bg-bone-dim">
        <Shell>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 py-5">
            {applications.map((application) =>
            <li key={application.id}>
                <Link
                to={`/applications#${application.id}`}
                className="font-mono text-[10px] uppercase tracking-label text-graphite transition-colors duration-200 ease-out hover:text-ink">
                
                  {application.name}
                </Link>
              </li>
            )}
          </ul>
        </Shell>
      </nav>

      {applications.map((application, index) =>
      <article
        key={application.id}
        id={application.id}
        className="border-b border-ink/10 bg-bone">
        
          <Shell>
            <div className="grid grid-cols-1 gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
              <div
              className={`lg:col-span-6 ${
              index % 2 === 1 ? 'lg:order-2 lg:col-start-7' : ''}`
              }>
              
                <Reveal className="overflow-hidden">
                  <motion.img
                  src={application.image}
                  alt={application.name}
                  initial={{ scale: 1.06 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
                  className="aspect-[3/2] w-full object-cover" />
                
                </Reveal>
              </div>

              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : 'lg:col-start-8'}`}>
                <Reveal>
                  <p className="tabular font-mono text-[11px] tracking-label text-moss">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-5 text-[36px] font-medium leading-[1.0] tracking-tightest text-ink lg:text-[48px]">
                    {application.name}
                  </h2>
                  <p className="mt-6 max-w-lg text-[19px] leading-snug tracking-tightest text-ink/85">
                    {application.lede}
                  </p>
                  <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-graphite">
                    {application.body}
                  </p>

                  <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-ink/10 pt-6 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-label text-graphite">
                        Critical requirements
                      </dt>
                      <dd className="mt-3 space-y-1.5">
                        {application.requirements.map((requirement) =>
                      <p key={requirement} className="text-[14px] text-ink/80">
                            {requirement}
                          </p>
                      )}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-label text-graphite">
                        Materials
                      </dt>
                      <dd className="mt-3 space-y-1.5">
                        {application.materials.map((material) =>
                      <p key={material} className="text-[14px] text-ink/80">
                            {material}
                          </p>
                      )}
                      </dd>
                    </div>
                  </dl>

                  <ActionLink to="/products" className="mt-10">
                    Matching materials
                  </ActionLink>
                </Reveal>
              </div>
            </div>
          </Shell>
        </article>
      )}

      <ContactCTA />
    </>);

}