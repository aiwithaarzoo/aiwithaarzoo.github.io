import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { HeroStage } from './HeroStage';
import { Emblem } from './Emblem';
import { hero, profile } from '../content';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.16, delayChildren: 0.5 } },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
};

const navItems = [
  { name: 'ABOUT', href: '#about' },
  { name: 'PROJECTS', href: '#work' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'JOURNEY', href: '#journey' },
  { name: 'CONTACT', href: '#contact' },
];

// One gradient per headline line, same as the reference: silver → gold → bronze.
const lineStyles = [
  'from-[#FFFFFF] via-[#C3CCC7] to-[#46524C] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]',
  'from-[#D9FBE8] via-[#2FBF71] to-[#0B3A21] drop-shadow-[0_8px_25px_rgba(47,191,113,0.35)]',
  'from-[#8FEFB8] via-[#1E8A50] to-[#052414] drop-shadow-[0_10px_30px_rgba(30,138,80,0.4)]',
];

export const HeroSection: React.FC<{ ready: boolean }> = ({ ready }) => {
  const state = ready ? 'visible' : 'hidden';
  return (
    <section id="top" className="relative w-full h-screen min-h-[640px] overflow-hidden bg-black text-cream">
      <HeroStage ready={ready} />

      {/* Emblem, bottom-right */}
      <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-12 z-10 pointer-events-none">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-36 h-36 bg-black/85 rounded-full blur-xl" />
          <motion.div
            animate={{ y: [-3, 3, -3], scale: [1, 1.03, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Emblem className="relative w-24 h-24 lg:w-32 lg:h-32 drop-shadow-[0_0_15px_rgba(63,224,138,0.25)]" />
          </motion.div>
        </div>
      </div>

      {/* Quote + signature card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={ready ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 1.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:flex absolute bottom-12 right-48 xl:right-52 flex-col items-start z-20 select-none"
      >
        <span className="text-xl text-[#2FBF71] leading-none font-serif mb-2">“</span>
        <div className="text-[9.5px] font-medium tracking-[0.24em] uppercase text-[#D3DED8] space-y-1 mb-3">
          {hero.quote.map((q) => (
            <p key={q}>{q}</p>
          ))}
        </div>
        <div className="w-28 h-px bg-gradient-to-r from-gold via-[#D6E2DB]/70 to-transparent shadow-[0_0_8px_rgba(63,224,138,0.4)] mb-2" />
        <motion.div
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={ready ? { clipPath: 'inset(0 0% 0 0)' } : {}}
          transition={{ delay: 2, duration: 1.6, ease: 'easeInOut' }}
          className="font-sig text-[2.6rem] text-[#5BE39A] leading-none -ml-0.5 pr-4"
          style={{ letterSpacing: '0.04em' }}
        >
          {profile.firstName}
        </motion.div>
      </motion.div>

      <div className="relative z-10 flex flex-col justify-between h-full w-full px-6 sm:px-12 lg:px-16 pt-6 pb-8 pointer-events-none">
        {/* Navigation */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative flex items-center justify-between w-full pointer-events-auto"
        >
          <a
            href="#"
            className="text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase text-[#DCE5E0] hover:opacity-75 transition-opacity"
          >
            {profile.logo}
          </a>
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-10 text-[11px] tracking-[0.28em] font-light uppercase text-[#AEBFB6] absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="relative group py-1 transition-colors duration-300 hover:text-[#F4FFF9]">
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-gold/50 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
        </motion.header>

        {/* Main row */}
        <div className="relative flex flex-col md:flex-row items-center justify-between w-full pt-4 pb-2 my-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={state}
            className="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-[37rem] xl:max-w-[40rem] pointer-events-auto z-20"
          >
            <motion.div variants={fadeUpVariants} className="mb-4">
              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-gold/90 border border-gold/25 bg-black/40 px-3 py-1.5 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                {profile.handle} · new build every week
              </span>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="relative mb-3.5 select-none">
              <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[7.8rem] tracking-tight uppercase leading-[0.83]">
                {hero.headline.map((line, i) => (
                  <span key={line} className={`block text-transparent bg-clip-text bg-gradient-to-b ${lineStyles[i % 3]}`}>
                    {line}
                  </span>
                ))}
              </h1>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="mb-4">
              <p className="text-[10px] sm:text-[11px] md:text-xs font-normal tracking-[0.28em] uppercase text-[#A9BDB3]">
                {hero.tags.map((t, i) => (
                  <span key={t}>
                    {i > 0 && <span className="text-bronze mx-1">•</span>}
                    {t}
                  </span>
                ))}
              </p>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="text-xs sm:text-sm md:text-[13.5px] font-light text-sand leading-[1.8] tracking-wide max-w-lg mb-6"
            >
              <p>
                {hero.description[0]}
                <br />
                {hero.description[1]}
              </p>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="flex flex-wrap items-center gap-4 sm:gap-6">
              <motion.a
                href="#work"
                whileHover={{ scale: 1.02 }}
                className="group relative inline-flex items-center space-x-3 px-6 sm:px-7 py-3.5 border border-bronze bg-[#0A120E]/80 hover:border-gold text-[#DCE5E0] hover:text-[#F4FFF9] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(63,224,138,0.18)]"
              >
                <span className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D6E2DB]/40 to-transparent" />
                <span>EXPLORE MY WORK</span>
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                className="group relative inline-flex items-center space-x-2 px-6 sm:px-7 py-3.5 border border-bronze/40 hover:border-bronze text-[#A3B8AD] hover:text-[#DCE5E0] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300"
              >
                <span>LET&apos;S TALK</span>
              </motion.a>
            </motion.div>
          </motion.div>

        </div>

        {/* scroll cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ delay: 2.2 }}
          className="pointer-events-auto self-start md:self-center flex items-center gap-3 text-[10px] tracking-[0.35em] uppercase text-sand/70 hover:text-cream"
        >
          <span className="relative block w-px h-8 bg-white/15 overflow-hidden">
            <motion.span
              className="absolute left-0 top-0 w-px h-3 bg-gold"
              animate={{ y: [-12, 32] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
          SCROLL
        </motion.a>
      </div>
    </section>
  );
};
