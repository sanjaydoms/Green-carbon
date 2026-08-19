import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue } from
'framer-motion';
import { recoveryFrames, recoveryOutputs } from '../../data/recovery';

interface FrameLayerProps {
  progress: MotionValue<number>;
  index: number;
  total: number;
  image: string;
  alt: string;
}

function FrameLayer({ progress, index, total, image, alt }: FrameLayerProps) {
  const span = 0.8 / total;
  const start = index * span;
  const opacity = useTransform(
    progress,
    [start - span * 0.35, start + span * 0.12, start + span * 0.88, start + span * 1.3],
    index === 0 ? [1, 1, 1, 0] : [0, 1, 1, 0]
  );
  const scale = useTransform(progress, [start - span, start + span], [1.06, 1]);

  return (
    <motion.img
      src={image}
      alt={alt}
      style={{ opacity, scale }}
      className="absolute inset-0 h-full w-full object-cover" />);


}

function CaptionLayer({ progress, index, total, caption }: Omit<FrameLayerProps, 'image' | 'alt'> & {caption: string;}) {
  const span = 0.8 / total;
  const start = index * span;
  const opacity = useTransform(
    progress,
    [start - span * 0.2, start + span * 0.2, start + span * 0.8, start + span * 1.1],
    index === 0 ? [1, 1, 1, 0] : [0, 1, 1, 0]
  );
  const y = useTransform(progress, [start - span * 0.2, start + span * 0.25], [14, 0]);

  return (
    <motion.p
      style={{ opacity, y }}
      className="absolute bottom-0 left-0 max-w-md text-[16px] leading-relaxed text-bone/70">
      
      {caption}
    </motion.p>);

}

export function RecoveryStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [outputsVisible, setOutputsVisible] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const span = 0.8 / recoveryFrames.length;
    const next = Math.min(recoveryFrames.length - 1, Math.max(0, Math.floor(value / span)));
    setActive(next);
    setOutputsVisible(value > 0.82);
  });

  return (
    <section ref={sectionRef} className="relative h-[520vh] bg-ink">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          {recoveryFrames.map((frame, index) =>
          <FrameLayer
            key={frame.id}
            progress={scrollYProgress}
            index={index}
            total={recoveryFrames.length}
            image={frame.image}
            alt={`${frame.label} — recovery stage ${frame.step}`} />

          )}
          <div className="absolute inset-0 bg-ink/45" aria-hidden="true" />
        </div>

        <div className="relative mx-auto flex h-full w-full max-w-shell flex-col justify-between px-6 pb-14 pt-28 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-label text-bone/50">
                <span className="mr-3 text-moss-light">03</span> Recovery story
              </p>
              <h2 className="mt-7 max-w-2xl text-[34px] font-medium leading-[1.02] tracking-tightest text-bone sm:text-[46px] lg:text-[58px]">
                From one tyre to multiple material streams.
              </h2>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <ol className="border-t border-bone/20">
                {recoveryFrames.map((frame, index) =>
                <li
                  key={frame.id}
                  className="flex items-center justify-between border-b border-bone/15 py-3">
                  
                    <span
                    className={`font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out ${
                    index === active ? 'text-bone' : 'text-bone/35'}`
                    }>
                    
                      <span className="mr-3 tabular">{frame.step}</span>
                      {frame.label}
                    </span>
                    <span
                    className={`block h-px w-8 transition-colors duration-200 ease-out ${
                    index === active ? 'bg-moss-light' : 'bg-bone/20'}`
                    }
                    aria-hidden="true" />
                  
                  </li>
                )}
              </ol>
            </div>
          </div>

          <div className="relative h-40 sm:h-32">
            {recoveryFrames.map((frame, index) =>
            <CaptionLayer
              key={frame.id}
              progress={scrollYProgress}
              index={index}
              total={recoveryFrames.length}
              caption={frame.caption} />

            )}
          </div>
        </div>

        <motion.div
          initial={false}
          animate={{
            opacity: outputsVisible ? 1 : 0,
            y: outputsVisible ? 0 : 24
          }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="pointer-events-none absolute inset-0 flex items-center bg-ink/85"
          aria-hidden={!outputsVisible}>
          
          <div className="mx-auto w-full max-w-shell px-6 md:px-10 lg:px-16">
            <p className="font-mono text-[10px] uppercase tracking-label text-moss-light">
              Recovered streams
            </p>
            <div className="mt-10 grid grid-cols-1 gap-px border-t border-bone/20 sm:grid-cols-2 lg:grid-cols-4">
              {recoveryOutputs.map((output, index) =>
              <motion.div
                key={output.name}
                animate={{
                  opacity: outputsVisible ? 1 : 0,
                  y: outputsVisible ? 0 : 18
                }}
                transition={{
                  duration: 0.3,
                  delay: outputsVisible ? index * 0.05 : 0,
                  ease: [0.23, 1, 0.32, 1]
                }}
                className="border-b border-bone/15 py-8 pr-8 lg:border-b-0 lg:border-r lg:last:border-r-0">
                
                  <p className="tabular font-mono text-[11px] text-bone/40">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-5 text-[22px] font-medium leading-tight tracking-tightest text-bone">
                    {output.name}
                  </h3>
                  <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-bone/55">
                    {output.detail}
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}