import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';

const HERO_IMAGE = "/3177135a-c9d6-4d51-b630-8e7df1faea94.jpg";


const meta = [
{ label: 'Carbon materials', value: 'ASTM classified' },
{ label: 'Masterbatch', value: 'Carrier specified' },
{ label: 'Circular streams', value: 'Four outputs' }];


export function Hero() {
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0, 0.18], ['0%', '8%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
      <motion.img
        src={HERO_IMAGE}
        alt="A single truck tyre in an industrial hall, its edge dispersing into carbon particles"
        style={{ y: imageY }}
        className="absolute inset-0 h-[112%] w-full object-cover" />
      
      <div className="absolute inset-0 bg-ink/55" aria-hidden="true" />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative mx-auto flex h-full w-full max-w-shell flex-col justify-end px-6 pb-14 md:px-10 lg:px-16">
        
        <div className="max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="font-mono text-[10px] uppercase tracking-label text-bone/60">
            
            Advanced materials &amp; circular manufacturing
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="mt-7 text-[13vw] font-medium leading-[0.9] tracking-tightest text-bone sm:text-[9vw] lg:text-[7.4vw]">
            
            Materials that move
            <br />
            industry forward.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mt-12 flex flex-wrap items-center gap-4">
            
            <Link
              to="/products"
              className="group inline-flex items-center gap-3 bg-bone px-7 py-4 font-mono text-[11px] uppercase tracking-label text-ink transition-colors duration-200 ease-out hover:bg-moss-light">
              
              Explore materials
              <ArrowRightIcon
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true" />
              
            </Link>
            <Link
              to="/technology"
              className="inline-flex items-center gap-3 border border-bone/35 px-7 py-4 font-mono text-[11px] uppercase tracking-label text-bone transition-colors duration-200 ease-out hover:border-moss-light hover:text-moss-light">
              
              Our technology
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="mt-16 grid grid-cols-1 gap-px border-t border-bone/20 pt-6 sm:grid-cols-3">
          
          {meta.map((item) =>
          <div key={item.label} className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] uppercase tracking-label text-bone/45">
                {item.label}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-label text-moss-light">
                {item.value}
              </span>
            </div>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="pointer-events-none absolute bottom-14 right-6 hidden items-center gap-3 md:right-10 lg:right-16 lg:flex"
        aria-hidden="true">
        
        <span className="font-mono text-[10px] uppercase tracking-label text-bone/45">Scroll</span>
        <span className="relative block h-12 w-px bg-bone/25">
          <motion.span
            className="absolute left-0 top-0 block h-4 w-px bg-moss-light"
            animate={{ y: [0, 32, 32] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', times: [0, 0.6, 1] }} />
          
        </span>
      </motion.div>
    </section>);

}