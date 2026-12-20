import { marquee } from '../content';

const Row: React.FC<{ reverse?: boolean; outline?: boolean }> = ({ reverse, outline }) => {
  const items = [...marquee, ...marquee];
  return (
    <div className="overflow-hidden whitespace-nowrap py-3">
      <div className={`marquee-track inline-flex ${reverse ? 'reverse' : ''}`}>
        {items.map((m, i) => (
          <span key={i} className="flex items-center">
            <span
              className={`font-display text-4xl sm:text-5xl tracking-wide px-6 ${
                outline ? 'text-transparent [-webkit-text-stroke:1px_rgba(63,224,138,0.55)]' : 'text-[#DCE5E0]'
              }`}
            >
              {m}
            </span>
            <span className="text-gold text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export const Marquee: React.FC = () => (
  <div className="relative bg-black border-y border-bronze/25 py-4 select-none" aria-hidden="true">
    <Row />
    <Row reverse outline />
  </div>
);
