import React from 'react';
import { Shell } from '../ui/Shell';
import { Reveal } from '../ui/Reveal';
import { TechLabel } from '../ui/TechLabel';
import { ActionLink } from '../ui/ActionLink';
import { specColumns, specRows } from '../../data/specTable';
import { SPEC_POLICY } from '../../data/products';

interface TechnicalSpecsProps {
  index?: string;
}

export function TechnicalSpecs({ index = '06' }: TechnicalSpecsProps) {
  return (
    <section id="technical-data" className="border-t border-ink/10 bg-bone py-24 lg:py-32">
      <Shell>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <TechLabel index={index}>Technical credibility</TechLabel>
              <h2 className="mt-7 max-w-sm text-[34px] font-medium leading-[1.04] tracking-tightest text-ink lg:text-[44px]">
                Published only where it is traceable.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.05}>
              <p className="max-w-xl text-[16px] leading-relaxed text-graphite">{SPEC_POLICY}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <ActionLink to="/contact#data" variant="solid">
                  Download technical data
                </ActionLink>
                <ActionLink to="/contact#expert" variant="outline">
                  Talk to technical team
                </ActionLink>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-20">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] border-collapse text-left">
              <caption className="sr-only">
                Comparison of published parameters across FINSTER material grades
              </caption>
              <thead>
                <tr className="border-y border-ink/15">
                  <th scope="col" className="w-[22%] py-5 pr-6 align-bottom">
                    <span className="font-mono text-[10px] uppercase tracking-label text-graphite">
                      Parameter
                    </span>
                  </th>
                  <th scope="col" className="w-[14%] py-5 pr-6 align-bottom">
                    <span className="font-mono text-[10px] uppercase tracking-label text-graphite">
                      Method
                    </span>
                  </th>
                  {specColumns.map((column) =>
                  <th key={column.name} scope="col" className="py-5 pr-6 align-bottom">
                      <span className="block text-[16px] font-medium tracking-tightest text-ink">
                        {column.name}
                      </span>
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-label text-moss">
                        {column.note}
                      </span>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {specRows.map((row) =>
                <tr key={row.parameter} className="border-b border-ink/10">
                    <th scope="row" className="py-4 pr-6 text-[15px] font-medium text-ink">
                      {row.parameter}
                    </th>
                    <td className="py-4 pr-6 font-mono text-[10px] uppercase tracking-label text-graphite">
                      {row.method}
                    </td>
                    {row.values.map((value, valueIndex) =>
                  <td
                    key={`${row.parameter}-${specColumns[valueIndex].name}`}
                    className={`tabular py-4 pr-6 text-[14px] ${
                    value === 'On request' || value === '—' ?
                    'text-graphite/70' :
                    'text-ink'}`
                    }>
                    
                        {value}
                      </td>
                  )}
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Shell>
    </section>);

}