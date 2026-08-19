import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckIcon } from 'lucide-react';
import { Shell } from '../components/ui/Shell';
import { Reveal } from '../components/ui/Reveal';
import { products } from '../data/products';

type EnquiryType = 'expert' | 'data' | 'sample';
type Status = 'idle' | 'submitting' | 'success' | 'error';

const routes: Array<{id: EnquiryType;name: string;detail: string;}> = [
{
  id: 'expert',
  name: 'Talk to an expert',
  detail: 'A technical conversation about the property that is limiting your part or process.'
},
{
  id: 'data',
  name: 'Request technical data',
  detail: 'Specification sheets, classification references and lot documentation for a named grade.'
},
{
  id: 'sample',
  name: 'Request a sample',
  detail: 'Laboratory quantity for evaluation, followed by a line trial where the results justify it.'
}];


export function Contact() {
  const { hash } = useLocation();
  const [type, setType] = useState<EnquiryType>('expert');
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    country: '',
    material: '',
    message: ''
  });

  useEffect(() => {
    const target = hash.replace('#', '');
    if (target === 'expert' || target === 'data' || target === 'sample') {
      setType(target);
    }
  }, [hash]);

  const update = (field: keyof typeof form) => (
  event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
  setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name || !form.company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus('error');
      return;
    }
    setStatus('submitting');
    window.setTimeout(() => setStatus('success'), 900);
  };

  const fieldClass =
  'w-full border-b border-bone/25 bg-transparent pb-3 pt-2 text-[16px] text-bone placeholder:text-bone/35 transition-colors duration-200 ease-out focus:border-moss-light';
  const labelClass = 'font-mono text-[10px] uppercase tracking-label text-bone/45';

  return (
    <section className="bg-ink pb-28 pt-40 lg:pt-48">
      <Shell>
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-label text-bone/45">Contact</p>
          <h1 className="mt-8 max-w-4xl text-[38px] font-medium leading-[1.0] tracking-tightest text-bone sm:text-[54px] lg:text-[70px]">
            Let’s engineer the right material for your application.
          </h1>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="border-t border-bone/20">
              {routes.map((route) => {
                const active = type === route.id;
                return (
                  <div key={route.id} id={route.id} className="border-b border-bone/15">
                    <button
                      type="button"
                      onClick={() => setType(route.id)}
                      aria-pressed={active}
                      className="group flex w-full items-start gap-5 py-7 text-left">
                      
                      <span
                        className={`mt-1.5 block h-[9px] w-[9px] shrink-0 transition-colors duration-200 ease-out ${
                        active ? 'bg-moss-light' : 'bg-bone/20'}`
                        }
                        aria-hidden="true" />
                      
                      <span>
                        <span
                          className={`block text-[22px] font-medium leading-tight tracking-tightest transition-colors duration-200 ease-out ${
                          active ? 'text-bone' : 'text-bone/60 group-hover:text-bone'}`
                          }>
                          
                          {route.name}
                        </span>
                        <span className="mt-3 block max-w-sm text-[14px] leading-relaxed text-bone/50">
                          {route.detail}
                        </span>
                      </span>
                    </button>
                  </div>);

              })}
            </div>

            <p className="mt-10 max-w-sm font-mono text-[10px] uppercase leading-relaxed tracking-label text-bone/40">
              Technical enquiries are answered by the team responsible for the grade, not by a general
              mailbox.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {status === 'success' ?
            <div className="border border-bone/20 p-10">
                <span className="flex h-10 w-10 items-center justify-center bg-moss-light">
                  <CheckIcon className="h-5 w-5 text-ink" strokeWidth={2} aria-hidden="true" />
                </span>
                <h2 className="mt-8 text-[28px] font-medium leading-tight tracking-tightest text-bone">
                  Enquiry received.
                </h2>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-bone/60">
                  Your request has been routed to the team responsible for{' '}
                  {form.material || 'the materials you named'}. Expect a reply with the relevant
                  documentation attached.
                </p>
                <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setForm({
                    name: '',
                    company: '',
                    email: '',
                    country: '',
                    material: '',
                    message: ''
                  });
                }}
                className="mt-10 font-mono text-[11px] uppercase tracking-label text-moss-light transition-colors duration-200 ease-out hover:text-bone">
                
                  Send another enquiry
                </button>
              </div> :

            <form onSubmit={submit} noValidate className="space-y-10">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Name
                    </label>
                    <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={update('name')}
                    className={`${fieldClass} mt-3`}
                    placeholder="Full name"
                    required />
                  
                  </div>
                  <div>
                    <label htmlFor="company" className={labelClass}>
                      Company
                    </label>
                    <input
                    id="company"
                    name="company"
                    value={form.company}
                    onChange={update('company')}
                    className={`${fieldClass} mt-3`}
                    placeholder="Organisation"
                    required />
                  
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Work email
                    </label>
                    <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    className={`${fieldClass} mt-3`}
                    placeholder="name@company.com"
                    required />
                  
                  </div>
                  <div>
                    <label htmlFor="country" className={labelClass}>
                      Country
                    </label>
                    <input
                    id="country"
                    name="country"
                    value={form.country}
                    onChange={update('country')}
                    className={`${fieldClass} mt-3`}
                    placeholder="Where the material ships" />
                  
                  </div>
                </div>

                <div>
                  <label htmlFor="material" className={labelClass}>
                    Material of interest
                  </label>
                  <select
                  id="material"
                  name="material"
                  value={form.material}
                  onChange={update('material')}
                  className={`${fieldClass} mt-3 appearance-none`}>
                  
                    <option value="" className="bg-ink">
                      Select a material
                    </option>
                    {products.map((product) =>
                  <option key={product.id} value={product.name} className="bg-ink">
                        {product.name} — {product.category}
                      </option>
                  )}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    Application &amp; requirement
                  </label>
                  <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={update('message')}
                  className={`${fieldClass} mt-3 resize-none`}
                  placeholder="Process, target property and the specification you are working to" />
                
                </div>

                {status === 'error' &&
              <p role="alert" className="text-[14px] text-moss-light">
                    Please add your name, company and a valid work email so we can route the enquiry
                    correctly.
                  </p>
              }

                <div className="flex flex-wrap items-center gap-8 border-t border-bone/15 pt-8">
                  <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bg-bone px-8 py-4 font-mono text-[11px] uppercase tracking-label text-ink transition-colors duration-200 ease-out hover:bg-moss-light disabled:opacity-60">
                  
                    {status === 'submitting' ?
                  'Sending…' :
                  routes.find((route) => route.id === type)?.name}
                  </button>
                  <p className="font-mono text-[10px] uppercase tracking-label text-bone/40">
                    Enquiry type · {routes.find((route) => route.id === type)?.name}
                  </p>
                </div>
              </form>
            }
          </div>
        </div>
      </Shell>
    </section>);

}