import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import portrait from '../assets/aarzoo-stage.webp';
import { about, profile } from '../content';
import { fadeUp, stagger } from './ui';

/** 3D tilt "access pass" card with a cursor spotlight. */
const PassCard: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const lx = useMotionValue(200);
  const ly = useMotionValue(200);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { damping: 18, stiffness: 220 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { damping: 18, stiffness: 220 });
  const light = useTransform(
    [lx, ly],
    ([x, y]) => `radial-gradient(circle 240px at ${x}px ${y}px, rgba(255,255,255,0.22), rgba(63,224,138,0.12), transparent 80%)`,
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    lx.set(e.clientX - r.left);
    ly.set(e.clientY - r.top);
  };

  return (
    <div style={{ perspective: 1200 }} className="w-full max-w-[400px] mx-auto">
      <motion.div
        ref={ref}
        data-hover
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => {
          setHover(false);
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-bronze/40 bg-gradient-to-b from-[#0e1812] to-black shadow-[0_30px_80px_rgba(0,0,0,0.8),0_0_40px_rgba(63,224,138,0.08)]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(63,224,138,0.22),transparent_60%)]" />
        <img
          src={portrait}
          alt={profile.fullName}
          className="absolute inset-0 w-full h-full object-cover object-top scale-[1.18] origin-[50%_8%] select-none"
          style={{ filter: 'saturate(1.05) contrast(1.05) brightness(0.95)' }}
          draggable={false}
        />
        <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black via-black/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6" style={{ transform: 'translateZ(40px)' }}>
          <p className="font-mono text-[9.5px] tracking-[0.3em] text-gold mb-2">ACCESS PASS · ALL AREAS</p>
          <p className="font-display text-4xl leading-none text-[#D9FBE8]">{profile.fullName.toUpperCase()}</p>
          <p className="text-[10px] tracking-[0.25em] uppercase text-sand mt-2">{profile.role}</p>
          <div className="flex items-end justify-between mt-4">
            <span className="font-sig text-3xl text-[#A7F3C9] drop-shadow-[0_0_12px_rgba(167,243,201,0.5)]">
              {profile.firstName}
            </span>
            <span className="font-mono text-[9px] text-bronze">{profile.handle.toUpperCase()}</span>
          </div>
        </div>
        <motion.div className="absolute inset-0 pointer-events-none mix-blend-overlay" style={{ background: light, opacity: hover ? 1 : 0 }} />
        {/* holographic sheen */}
        <div className="absolute inset-0 pointer-events-none opacity-30 bg-[linear-gradient(115deg,transparent_35%,rgba(217,251,232,0.25)_50%,transparent_65%)] shimmer" />
      </motion.div>
    </div>
  );
};

export const AboutSection: React.FC = () => (
  <section
    id="about"
    className="relative w-full min-h-screen bg-black py-24 lg:py-32 px-6 sm:px-12 lg:px-20 overflow-hidden flex items-center"
  >
    <div className="absolute -left-40 top-1/3 w-[40rem] h-[40rem] rounded-full bg-[radial-gradient(circle,rgba(63,224,138,0.07),transparent_65%)]" />
    <div className="relative grid lg:grid-cols-12 gap-16 lg:gap-12 items-center w-full max-w-7xl mx-auto">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-15%' }}
        className="lg:col-span-7"
      >
        <motion.div variants={fadeUp} className="flex items-center gap-4 mb-6">
          <span className="w-10 h-px bg-gold/40" />
          <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">ABOUT ME</span>
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem] tracking-tight uppercase leading-[0.88] mb-8"
        >
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-[#C3CCC7] to-[#5a6862]">
            {about.title[0]}
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#D9FBE8] via-[#2FBF71] to-[#0F4A2B]">
            {about.title[1]}
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#8FEFB8] via-[#1E8A50] to-[#052414]">
            {about.title[2]}
          </span>
        </motion.h2>
        {about.body.map((p) => (
          <motion.p
            key={p}
            variants={fadeUp}
            className="text-xs sm:text-sm md:text-[14.5px] font-light text-[#9DAEA6] leading-[1.85] tracking-wide mb-5 max-w-xl"
          >
            {p}
          </motion.p>
        ))}
        <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 max-w-xl">
          {about.stats.map((s, i) => (
            <div key={s.label} className="border-l border-bronze/40 pl-4">
              <div className={`font-display text-4xl tracking-tight ${i % 2 ? 'text-gold' : 'text-[#EEF4F1]'}`}>{s.value}</div>
              <div className="text-[10px] font-medium tracking-[0.18em] uppercase text-sand mt-1 leading-snug">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-5"
      >
        <PassCard />
      </motion.div>
    </div>
  </section>
);
