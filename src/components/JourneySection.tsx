import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { journey } from '../content';
import { SectionHeader } from './ui';

export const JourneySection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  return (
    <section id="journey" className="relative w-full bg-black py-24 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="THE JOURNEY" title={['HOW I', 'GOT HERE']} />
        <div ref={ref} className="relative pl-8 md:pl-0">
          {/* track + gold fill that draws as you scroll */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-bronze/25" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-gold via-[#D9FBE8] to-gold shadow-[0_0_10px_rgba(63,224,138,0.6)]"
          />
          {journey.map((j, i) => {
            const right = i % 2 === 1;
            return (
              <motion.div
                key={j.title}
                initial={{ opacity: 0, x: right ? 40 : -40, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-20%' }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative mb-16 last:mb-0 md:w-1/2 ${right ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}
              >
                <span
                  className={`absolute top-2 w-3 h-3 rounded-full bg-black border border-gold shadow-[0_0_12px_rgba(63,224,138,0.7)] -left-[38px] ${
                    right ? 'md:-left-[6px]' : 'md:left-auto md:-right-[6px]'
                  }`}
                />
                <span className="font-mono text-[11px] tracking-[0.3em] text-gold">{j.period}</span>
                <h3 className="font-display text-4xl sm:text-5xl text-white leading-none mt-2">{j.title}</h3>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#A9BDB3] mt-2 mb-4">{j.org}</p>
                <p className={`text-xs sm:text-sm font-light text-sand leading-[1.85] max-w-md ${right ? '' : 'md:ml-auto'}`}>
                  {j.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
