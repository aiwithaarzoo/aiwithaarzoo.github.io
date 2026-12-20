import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Two-part cursor: a champagne-gold dot that tracks the pointer almost instantly,
 * and a soft glowing ring that glides behind it. Position lives in motion values,
 * so moving the mouse never re-renders React (that's what keeps it smooth).
 * Grows over anything clickable, squeezes on click, hides on touch devices.
 */
export const Cursor: React.FC = () => {
  const [fine] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, { stiffness: 1400, damping: 60, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 1400, damping: 60, mass: 0.2 });
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  useEffect(() => {
    if (!fine) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: MouseEvent) => setHover(!!(e.target as HTMLElement).closest('a, button, [data-hover]'));
    const leave = () => setVisible(false);
    const press = () => setDown(true);
    const release = () => setDown(false);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('mouseover', over, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('mouseover', over);
      document.documentElement.removeEventListener('mouseleave', leave);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  const ringSize = hover ? 64 : 34;
  return (
    <>
      {/* trailing ring */}
      <motion.div
        className="fixed top-0 left-0 z-[100] pointer-events-none"
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      >
        <motion.div
          className="rounded-full -translate-x-1/2 -translate-y-1/2"
          animate={{
            width: ringSize,
            height: ringSize,
            scale: down ? 0.82 : 1,
            borderColor: hover ? 'rgba(217, 251, 232, 0.85)' : 'rgba(63, 224, 138, 0.45)',
            backgroundColor: hover ? 'rgba(63, 224, 138, 0.12)' : 'rgba(63, 224, 138, 0)',
            boxShadow: hover
              ? '0 0 28px rgba(63,224,138,0.45), inset 0 0 14px rgba(217,251,232,0.25)'
              : '0 0 14px rgba(63,224,138,0.18)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          style={{ borderWidth: 1, borderStyle: 'solid', backdropFilter: 'blur(1.5px)' }}
        />
      </motion.div>

      {/* leading dot */}
      <motion.div
        className="fixed top-0 left-0 z-[101] pointer-events-none"
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="rounded-full -translate-x-1/2 -translate-y-1/2"
          animate={{ width: hover ? 4 : 7, height: hover ? 4 : 7 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          style={{
            background: 'radial-gradient(circle at 35% 35%, #F0FFF6, #A7F3C9 45%, #2FBF71)',
            boxShadow: '0 0 10px rgba(167,243,201,0.9), 0 0 22px rgba(63,224,138,0.5)',
          }}
        />
      </motion.div>
    </>
  );
};
