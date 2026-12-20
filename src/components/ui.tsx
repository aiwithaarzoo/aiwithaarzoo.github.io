import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
};

export const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

/** "— ABOUT" label + big gradient title, used at the top of each section. */
export const SectionHeader: React.FC<{ label: string; title: string[]; aside?: string }> = ({
  label,
  title,
  aside,
}) => (
  <motion.div
    variants={stagger}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-15%' }}
    className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 lg:mb-20"
  >
    <div>
      <motion.div variants={fadeUp} className="flex items-center gap-4 mb-5">
        <span className="w-10 h-px bg-gold/40" />
        <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">{label}</span>
      </motion.div>
      <motion.h2
        variants={fadeUp}
        className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.86]"
      >
        {title.map((t, i) => (
          <span
            key={t}
            className={`block text-transparent bg-clip-text bg-gradient-to-b ${
              i % 2 === 0 ? 'from-white via-[#C3CCC7] to-[#5a6862]' : 'from-[#D9FBE8] via-[#2FBF71] to-[#0F4A2B]'
            }`}
          >
            {t}
          </span>
        ))}
      </motion.h2>
    </div>
    {aside && (
      <motion.p variants={fadeUp} className="text-xs sm:text-sm font-light text-sand max-w-sm leading-relaxed">
        {aside}
      </motion.p>
    )}
  </motion.div>
);
