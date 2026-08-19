import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/sections/PageHeader';
import { Shell } from '../components/ui/Shell';
import { TechLabel } from '../components/ui/TechLabel';
import { FilterGroup } from '../components/products/FilterGroup';
import { ProductEntry } from '../components/products/ProductEntry';
import { ContactCTA } from '../components/sections/ContactCTA';
import { products, productCategories, SPEC_POLICY } from '../data/products';
import type { ProductCategory } from '../types';

const gradeOptions = ['HAF', 'FEF', 'GPF', 'Carrier systems', 'Recovered streams'];

const performanceOptions = [
'High reinforcement',
'Abrasion resistance',
'Extrusion stability',
'Dispersion control',
'Colour consistency',
'Film strength',
'Circular content',
'Bespoke development'];


const applicationOptions = [
'Plastics',
'Rubber',
'Automotive',
'Pipes & Infrastructure',
'Films & Packaging',
'Agriculture',
'Coatings'];


function gradeFamily(grade: string, category: ProductCategory) {
  if (grade.startsWith('HAF')) return 'HAF';
  if (grade.startsWith('FEF')) return 'FEF';
  if (grade.startsWith('GPF')) return 'GPF';
  if (category === 'Masterbatch') return 'Carrier systems';
  return 'Recovered streams';
}

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const productParam = searchParams.get('product');

  const [grades, setGrades] = useState<string[]>([]);
  const [apps, setApps] = useState<string[]>([]);
  const [performance, setPerformance] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(productParam);

  useEffect(() => {
    setExpanded(productParam);
  }, [productParam]);

  const activeCategory = productCategories.includes(categoryParam as ProductCategory) ?
  categoryParam as ProductCategory :
  null;

  const setCategory = (category: ProductCategory | null) => {
    const next = new URLSearchParams(searchParams);
    if (category) {
      next.set('category', category);
    } else {
      next.delete('category');
    }
    next.delete('product');
    setSearchParams(next);
  };

  const toggle = (list: string[], setList: (value: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const results = useMemo(
    () =>
    products.filter((product) => {
      if (activeCategory && product.category !== activeCategory) return false;
      if (grades.length && !grades.includes(gradeFamily(product.grade, product.category)))
      return false;
      if (apps.length && !apps.some((app) => product.applications.includes(app))) return false;
      if (performance.length && !performance.some((tag) => product.performance.includes(tag)))
      return false;
      return true;
    }),
    [activeCategory, grades, apps, performance]
  );

  const activeFilters = grades.length + apps.length + performance.length;

  return (
    <>
      <PageHeader
        label="Materials catalogue"
        title="Specify by property, not by catalogue."
        lede="Thirteen materials across three divisions. Filter by material, grade, application or the performance property that governs your compound — then request the data set behind it."
        meta={[
        { label: 'Materials', value: String(products.length) },
        { label: 'Divisions', value: '3' }]
        } />
      

      <section className="border-t border-ink/10 bg-bone pb-24">
        <Shell>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-ink/10 py-6">
            <button
              type="button"
              onClick={() => setCategory(null)}
              aria-pressed={!activeCategory}
              className={`font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out ${
              !activeCategory ? 'text-ink' : 'text-graphite hover:text-ink'}`
              }>
              
              All materials
            </button>
            {productCategories.map((category) =>
            <button
              key={category}
              type="button"
              onClick={() => setCategory(category)}
              aria-pressed={activeCategory === category}
              className={`font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out ${
              activeCategory === category ? 'text-ink' : 'text-graphite hover:text-ink'}`
              }>
              
                {category}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-3">
              <div className="sticky top-28 space-y-10 pt-10">
                <div className="flex items-baseline justify-between">
                  <TechLabel>Filters</TechLabel>
                  {activeFilters > 0 &&
                  <button
                    type="button"
                    onClick={() => {
                      setGrades([]);
                      setApps([]);
                      setPerformance([]);
                    }}
                    className="font-mono text-[10px] uppercase tracking-label text-moss transition-colors duration-200 ease-out hover:text-ink">
                    
                      Clear ({activeFilters})
                    </button>
                  }
                </div>
                <FilterGroup
                  label="Material"
                  options={productCategories}
                  selected={activeCategory ? [activeCategory] : []}
                  onToggle={(value) =>
                  setCategory(activeCategory === value ? null : value as ProductCategory)
                  } />
                
                <FilterGroup
                  label="Grade"
                  options={gradeOptions}
                  selected={grades}
                  onToggle={(value) => toggle(grades, setGrades, value)} />
                
                <FilterGroup
                  label="Application"
                  options={applicationOptions}
                  selected={apps}
                  onToggle={(value) => toggle(apps, setApps, value)} />
                
                <FilterGroup
                  label="Performance"
                  options={performanceOptions}
                  selected={performance}
                  onToggle={(value) => toggle(performance, setPerformance, value)} />
                
              </div>
            </aside>

            <div className="lg:col-span-9">
              <div className="flex items-baseline justify-between border-b border-ink/15 py-6">
                <p className="tabular font-mono text-[10px] uppercase tracking-label text-graphite">
                  {results.length} {results.length === 1 ? 'material' : 'materials'}
                </p>
                <p className="hidden max-w-md text-right font-mono text-[10px] uppercase leading-relaxed tracking-label text-graphite/70 md:block">
                  Values on request are confirmed per batch
                </p>
              </div>

              {results.length === 0 ?
              <div className="border-b border-ink/10 py-24 text-center">
                  <p className="text-[24px] font-medium tracking-tightest text-ink">
                    No material matches this combination.
                  </p>
                  <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-graphite">
                    Clear a filter, or send us the specification and we will confirm whether it sits
                    inside our development range.
                  </p>
                </div> :

              results.map((product) =>
              <ProductEntry
                key={product.id}
                product={product}
                expanded={expanded === product.id}
                onToggle={() =>
                setExpanded((current) => current === product.id ? null : product.id)
                } />

              )
              }

              <p className="mt-10 max-w-2xl text-[13px] leading-relaxed text-graphite">
                {SPEC_POLICY}
              </p>
            </div>
          </div>
        </Shell>
      </section>

      <ContactCTA />
    </>);

}