import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import portrait from '../assets/aarzoo-cutout.webp';
import { profile } from '../content';

/** Floating dust caught in the spotlight. */
const Dust: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    let w = 0,
      h = 0,
      raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const motes = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      s: Math.random() * 0.00025 + 0.00008,
      p: Math.random() * Math.PI * 2,
    }));
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= m.s;
        if (m.y < -0.02) m.y = 1.02;
        const x = (m.x + Math.sin(t * 0.0003 + m.p) * 0.01) * w;
        const y = m.y * h;
        // brighter inside the cone (right-center of screen)
        const inCone = Math.max(0, 1 - Math.abs(x / w - 0.68) * 3);
        const a = (0.12 + inCone * 0.6) * (0.6 + 0.4 * Math.sin(t * 0.002 + m.p));
        ctx.fillStyle = `rgba(217, 251, 232, ${a})`;
        ctx.beginPath();
        ctx.arc(x, y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
};

/** Occasional green lightning in the top corners, with a faint flash over the whole stage. */
const BOLTS = [
  'M 8 0 L 13 14 L 9 15 L 17 33 L 12 34 L 22 60 L 15 61 L 26 92',
  'M 92 0 L 86 12 L 90 13 L 81 30 L 86 31 L 76 52 L 82 53 L 70 80',
];
const Lightning: React.FC = () => {
  const [flash, setFlash] = useState<{ id: number; bolt: number } | null>(null);
  useEffect(() => {
    let t = 0;
    const schedule = () => {
      t = window.setTimeout(() => {
        setFlash({ id: Date.now(), bolt: Math.random() < 0.5 ? 0 : 1 });
        schedule();
      }, 4000 + Math.random() * 5000);
    };
    schedule();
    return () => clearTimeout(t);
  }, []);
  if (!flash) return null;
  return (
    <motion.div
      key={flash.id}
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0.25, 0.9, 0] }}
      transition={{ duration: 0.55, times: [0, 0.1, 0.25, 0.4, 1] }}
    >
      <div className="absolute inset-0 bg-[#3FE08A]/[0.06] mix-blend-screen" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-0 top-0 w-full h-[45%]">
        <path d={BOLTS[flash.bolt]} fill="none" stroke="#D9FBE8" strokeWidth="0.35" vectorEffect="non-scaling-stroke"
          style={{ filter: 'drop-shadow(0 0 4px #3FE08A) drop-shadow(0 0 12px #3FE08A)' }} />
      </svg>
    </motion.div>
  );
};

/**
 * The cinematic backdrop for the hero: dark stage, flickering spotlight, smoke,
 * dust, and the portrait easing in with mouse parallax.
 * If profile.heroVideo is set, a video replaces the portrait (like the reference site).
 */
export const HeroStage: React.FC<{ ready: boolean }> = ({ ready }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { damping: 30, stiffness: 80 });
  const sy = useSpring(my, { damping: 30, stiffness: 80 });
  const imgX = useTransform(sx, [-0.5, 0.5], [18, -18]);
  const imgY = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const lightX = useTransform(sx, [-0.5, 0.5], [-60, 60]);
  const [videoFailed, setVideoFailed] = useState(false);
  // the clip already has its own spotlight + smoke, so the CSS ones only show with the photo
  const useVideo = !!profile.heroVideo && !videoFailed;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-black">
      {!useVideo && (
        <>
      {/* stage floor glow */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(ellipse_at_68%_100%,rgba(46,107,74,0.25),transparent_60%)]" />

      {/* smoke */}
      <div className="drift absolute right-[5%] top-[20%] w-[55vw] h-[55vw] rounded-full bg-[radial-gradient(circle,rgba(160,210,185,0.09),transparent_65%)] blur-2xl" />
      <div className="drift-slow absolute right-[25%] bottom-[-10%] w-[45vw] h-[45vw] rounded-full bg-[radial-gradient(circle,rgba(63,224,138,0.07),transparent_65%)] blur-2xl" />

      {/* spotlight cone */}
      <motion.div
        style={{ x: lightX }}
        className="flicker absolute -top-[10%] right-[-10%] md:right-[2%] w-[70vw] md:w-[44vw] h-[125%] origin-top"
      >
        <div
          className="w-full h-full blur-2xl"
          style={{
            clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)',
            background:
              'linear-gradient(to bottom, rgba(205,255,228,0.30), rgba(190,250,220,0.10) 55%, rgba(190,250,220,0) 85%)',
          }}
        />
      </motion.div>
        </>
      )}

      {/* video (like the reference site) or the animated photo */}
      {useVideo ? (
        <motion.div
          style={{ x: imgX, y: imgY }}
          initial={{ opacity: 0, scale: 1.08, filter: 'blur(10px) brightness(0.2)' }}
          animate={
            ready
              ? { opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)' }
              : { opacity: 0, scale: 1.08, filter: 'blur(10px) brightness(0.2)' }
          }
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
          // 16:9 clip, full height. Pushed right on desktop so you stand clear of the headline;
          // centred (and dimmed) on phones, where the text sits on top.
          className="absolute inset-y-0 h-full aspect-video left-1/2 -translate-x-[48%] opacity-55 md:opacity-100 md:left-auto md:right-0 md:translate-x-[22%] lg:translate-x-[12%] xl:translate-x-[10%]"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={profile.heroPoster}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover"
            style={{ filter: 'contrast(1.05) brightness(0.92)' }}
          >
            <source src={profile.heroVideo} type="video/mp4" onError={() => setVideoFailed(true)} />
          </video>
          {/* ruined skyline + fog framing you at the edges (same box as the video, so it stays aligned) */}
          {profile.heroOverlay && (
            <img src={profile.heroOverlay} alt="" className="absolute inset-0 w-full h-full select-none" draggable={false} />
          )}
          <Lightning />
          {/* darker, wet-looking floor */}
          <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-black/70 via-[#03120a]/40 to-transparent" />
        </motion.div>
      ) : (
        <motion.div
          style={{ x: imgX, y: imgY }}
          initial={{ opacity: 0, scale: 1.12, filter: 'blur(12px) brightness(0.2)' }}
          animate={
            ready
              ? { opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)' }
              : { opacity: 0, scale: 1.12, filter: 'blur(12px) brightness(0.2)' }
          }
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 right-[-45%] sm:right-[-25%] md:right-[-14%] lg:right-[-8%] xl:right-[-4%] h-[62vh] md:h-[70vh] lg:h-[76vh] aspect-[1031/773] opacity-50 md:opacity-100"
        >
          <motion.img
            src={portrait}
            alt={profile.fullName}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full object-contain object-bottom select-none"
            style={{
              filter:
                'saturate(0.9) contrast(1.12) brightness(0.85) drop-shadow(0 0 30px rgba(63,224,138,0.16))',
            }}
            draggable={false}
          />
        </motion.div>
      )}

      <Dust />

      {/* blends: soft left edge + bottom fade + vignette */}
      <div className="absolute inset-y-0 left-0 w-full md:w-[60%] bg-gradient-to-r from-black via-black/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[30vh] bg-gradient-to-t from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.75))]" />
    </div>
  );
};
