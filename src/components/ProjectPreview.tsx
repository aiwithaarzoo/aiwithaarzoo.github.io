import { useEffect, useRef } from 'react';

/**
 * Looping recording of the real project (captured frame by frame from the actual app, sped up).
 * Loads nothing until the card is near the screen, and only plays while it's visible.
 */
export const ProjectPreview: React.FC<{ name: string; title: string }> = ({ name, title }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== 'auto') v.preload = 'auto';
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 w-full h-full object-cover"
      src={`previews/${name}.mp4`}
      poster={`previews/${name}.webp`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`${title}: animated preview`}
    />
  );
};
