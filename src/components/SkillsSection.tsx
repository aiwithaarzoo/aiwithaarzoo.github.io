import { motion } from 'framer-motion';
import { skills } from '../content';
import { SectionHeader, fadeUp, stagger } from './ui';

export const SkillsSection: React.FC = () => (
  <section id="skills" className="relative w-full bg-black py-24 lg:py-32 px-6 sm:px-12 lg:px-20 overflow-hidden">
    <div className="absolute right-0 top-0 w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(63,224,138,0.06),transparent_65%)]" />
    <div className="relative max-w-7xl mx-auto">
      <SectionHeader
        label="THE ARSENAL"
        title={['TOOLS OF', 'THE TRADE']}
        aside="The stack behind the day job and the channel: agents, models and code that turns into art."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5"
      >
        {skills.map((s) => (
          <motion.div
            key={s.title}
            variants={fadeUp}
            data-hover
            whileHover={{ y: -6 }}
            className={`group relative ${s.span} overflow-hidden rounded-xl border border-bronze/30 bg-gradient-to-br from-[#0a120e] to-black p-7 sm:p-9 transition-colors hover:border-gold/50`}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_80%_0%,rgba(63,224,138,0.14),transparent_55%)]" />
            <div className="relative flex items-start justify-between mb-6">
              <span className="font-mono text-[10px] tracking-[0.3em] text-gold border border-gold/30 px-2 py-1">{s.badge}</span>
            </div>
            <h3 className="relative font-display text-4xl sm:text-5xl tracking-tight text-white group-hover:text-[#D9FBE8] transition-colors leading-[0.9] mb-3">
              {s.title}
            </h3>
            <p className="relative text-xs sm:text-sm font-light text-[#A6B5AE] leading-relaxed mb-6 max-w-lg">{s.description}</p>
            <div className="relative flex flex-wrap gap-2 mb-6">
              {s.items.map((it) => (
                <span
                  key={it}
                  className="px-3 py-1.5 text-[10.5px] tracking-[0.12em] uppercase border border-bronze/35 bg-[#0C1410] text-[#D6E2DB] group-hover:border-gold/40 transition-colors"
                >
                  {it}
                </span>
              ))}
            </div>
            <div className="relative pt-4 border-t border-bronze/20 flex items-center justify-between">
              <span className="font-mono text-[9.5px] tracking-[0.25em] uppercase text-bronze">STATUS</span>
              <span className="font-display text-2xl text-gold">{s.stat}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
