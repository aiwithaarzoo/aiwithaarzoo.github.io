import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { socials } from '../content';

const SECRET = 'prompt';

/**
 * Easter egg: typing "prompt" anywhere bursts gold confetti and reveals a secret card.
 * Built to make people screenshot it and send viewers to the Instagram DMs.
 */
export const SecretPrompt: React.FC = () => {
  const [open, setOpen] = useState(false);
  const buf = useRef('');
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;
      buf.current = (buf.current + e.key.toLowerCase()).slice(-SECRET.length);
      if (buf.current === SECRET) {
        setOpen(true);
        burst();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const burst = () => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    const cols = ['#D9FBE8', '#3FE08A', '#2FBF71', '#FFFFFF'];
    const ps = Array.from({ length: 220 }, () => ({
      x: c.width / 2,
      y: c.height / 2,
      vx: (Math.random() - 0.5) * 22,
      vy: Math.random() * -20 - 4,
      r: Math.random() * 6 + 3,
      a: Math.random() * 6,
      va: (Math.random() - 0.5) * 0.4,
      c: cols[Math.floor(Math.random() * cols.length)],
    }));
    let f = 0;
    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of ps) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.45;
        p.vx *= 0.99;
        p.a += p.va;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
        ctx.restore();
      }
      if (++f < 200) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, c.width, c.height);
    };
    tick();
  };

  return (
    <>
      <canvas ref={canvas} className="fixed inset-0 z-[95] pointer-events-none" />
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[94] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.85, y: 30, rotateX: 25 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full border border-gold/50 bg-gradient-to-b from-[#0e1812] to-black p-8 text-center shadow-[0_0_80px_rgba(63,224,138,0.3)]"
            >
              <p className="font-mono text-[10px] tracking-[0.35em] text-gold mb-4">✦ SECRET UNLOCKED ✦</p>
              <h3 className="font-display text-5xl leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#D9FBE8] via-[#2FBF71] to-[#0F4A2B]">
                YOU FOUND THE
                <br />
                SECRET PROMPT
              </h3>
              <p className="text-sm font-light text-sand mt-5 leading-relaxed">
                Only the curious get here. DM me the word <b className="text-gold">PROMPT</b> on Instagram and I&apos;ll send you
                the exact one-prompt build behind this site.
              </p>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-7 px-7 py-3.5 bg-gradient-to-b from-[#D9FBE8] via-[#3FE08A] to-[#1E8A50] text-black text-[11px] font-semibold tracking-[0.24em] uppercase"
              >
                SEND “PROMPT” ↗
              </a>
              <button onClick={() => setOpen(false)} className="block mx-auto mt-5 text-[10px] tracking-[0.3em] text-bronze hover:text-cream">
                CLOSE
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
