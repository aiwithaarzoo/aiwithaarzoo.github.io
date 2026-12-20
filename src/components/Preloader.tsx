import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../content';

/** Film-intro preloader: letterbox bars, a counter, then the bars open onto the hero. */
export const Preloader: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const start = performance.now();
    const total = 2200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setVisible(false);
          document.documentElement.style.overflow = '';
          doneRef.current();
        }, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="fixed inset-0 z-[100] pointer-events-none" exit={{ opacity: 1 }} transition={{ duration: 1.1 }}>
          {/* top + bottom bars that slide away */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1/2 bg-black"
            exit={{ y: '-100%' }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1/2 bg-black"
            exit={{ y: '100%' }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center"
            exit={{ opacity: 0, filter: 'blur(8px)' }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.2em' }}
              animate={{ opacity: 1, letterSpacing: '0.6em' }}
              transition={{ duration: 2, ease: 'easeOut' }}
              className="text-[10px] sm:text-xs uppercase text-sand mb-5 pl-[0.6em]"
            >
              {profile.handle} presents
            </motion.p>
            <h1 className="font-display text-6xl sm:text-8xl tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#D9FBE8] via-[#2FBF71] to-[#0B3A21]">
              {profile.fullName.toUpperCase()}
            </h1>
            <div className="mt-8 w-48 h-px bg-white/10 overflow-hidden">
              <div className="h-full bg-gold" style={{ width: `${count}%` }} />
            </div>
            <p className="mt-3 font-mono text-[11px] tracking-[0.3em] text-bronze">{String(count).padStart(3, '0')}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
