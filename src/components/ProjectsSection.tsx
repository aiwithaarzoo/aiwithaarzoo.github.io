import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { projects } from '../content';
import { ProjectPreview } from './ProjectPreview';
import { SectionHeader } from './ui';

type Project = (typeof projects)[number];

const Card: React.FC<{ p: Project; i: number; total: number; progress: MotionValue<number> }> = ({ p, i, total, progress }) => {
  // cards shrink slightly as later cards stack on top
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - i) * 0.03]);
  return (
    <div
      className={`sticky flex items-start justify-center ${i === total - 1 ? 'pb-8' : 'h-[88vh]'}`}
      style={{ top: `calc(8vh + ${i * 22}px)` }}
    >
      <motion.article
        style={{ scale }}
        className="group relative w-full max-w-6xl origin-top grid md:grid-cols-2 overflow-hidden rounded-2xl border border-bronze/35 bg-gradient-to-br from-[#0c150f] via-[#070c09] to-black shadow-[0_-20px_60px_rgba(0,0,0,0.85)]"
      >
        <div className="relative p-7 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[420px]">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-gold/40" />
              <span className="font-mono text-[10.5px] tracking-[0.25em] uppercase text-sand">{p.kicker}</span>
            </div>
            <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white mb-4 group-hover:text-[#D9FBE8] transition-colors uppercase leading-[0.9]">
              {p.title}
            </h3>
            <p className="text-xs sm:text-sm md:text-[14px] font-light text-[#A6B5AE] leading-[1.85] tracking-wide mb-8 max-w-xl">
              {p.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-bronze/40 bg-[#0C1410] text-[#D6E2DB] group-hover:border-gold/50 transition-all"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-end justify-between gap-4 relative z-10">
            <div>
              <span className="font-mono text-[9.5px] tracking-[0.25em] uppercase text-bronze block mb-1">{p.metric.label}</span>
              <span className="font-display text-3xl text-[#D9FBE8]">{p.metric.value}</span>
            </div>
            <a
              href={p.reel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3 border border-bronze bg-[#0C1410] hover:border-gold hover:bg-gold text-[#DCE5E0] hover:text-black text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300"
            >
              VIEW ON IG <span>↗</span>
            </a>
          </div>
        </div>
        <div className="relative min-h-[260px] md:min-h-full border-t md:border-t-0 md:border-l border-bronze/25">
          <ProjectPreview name={p.preview} title={p.title} />
          <span className="absolute top-4 right-4 font-mono text-[9px] tracking-[0.3em] text-gold/70 border border-gold/25 px-2 py-1 bg-black/50">
            ● LIVE
          </span>
        </div>
      </motion.article>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section id="work" className="relative w-full bg-black pt-24 lg:pt-32 pb-24 px-6 sm:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="SELECTED BUILDS"
          title={['THINGS I MADE', 'WITH ONE PROMPT']}
          aside="Every build here started as a single prompt to an AI coding tool, then got tested until it was good enough to share."
        />
      </div>
      <div ref={ref} className="relative">
        {projects.map((p, i) => (
          <Card key={p.title} p={p} i={i} total={projects.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
};
