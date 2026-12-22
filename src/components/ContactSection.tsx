import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile, socials } from '../content';
import { Emblem } from './Emblem';
import { fadeUp, stagger } from './ui';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const data = { title: `${profile.fullName} · AI with Aarzoo`, text: 'This portfolio is a movie 🎬✨', url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      /* user cancelled */
    }
  };

  const links = [
    { name: 'Instagram', href: socials.instagram, handle: profile.handle },
    { name: 'GitHub', href: socials.github, handle: socials.github.replace('https://', '') },
    { name: 'LinkedIn', href: socials.linkedin, handle: 'Let’s connect' },
    ...(socials.email ? [{ name: 'Email', href: `mailto:${socials.email}`, handle: socials.email }] : []),
  ];

  return (
    <section id="contact" className="relative w-full bg-black pt-24 lg:pt-36 pb-10 px-6 sm:px-12 lg:px-20 overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 top-10 w-[60rem] h-[60rem] rounded-full bg-[radial-gradient(circle,rgba(63,224,138,0.09),transparent_60%)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-15%' }}
        className="relative max-w-6xl mx-auto text-center"
      >
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-8">
          <span className="w-10 h-px bg-gold/40" />
          <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">SAY HI</span>
        </motion.div>
        <motion.h2 variants={fadeUp} className="font-display uppercase leading-[0.82] tracking-tight text-[18vw] md:text-[11rem]">
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-[#C3CCC7] to-[#46524C]">LET&apos;S BUILD</span>
          <span className="block text-transparent bg-clip-text bg-[linear-gradient(110deg,#0B3A21_20%,#D9FBE8_45%,#2FBF71_55%,#0B3A21_80%)] shimmer">
            SOMETHING WILD
          </span>
        </motion.h2>
        <motion.p variants={fadeUp} className="text-sm font-light text-sand max-w-xl mx-auto mt-8 leading-relaxed">
          Collabs, talks, brand partnerships or a build you want to see on the channel. My DMs are open.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4 mt-10">
          <a
            href={socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-b from-[#D9FBE8] via-[#3FE08A] to-[#1E8A50] text-black text-[11px] font-semibold tracking-[0.24em] uppercase shadow-[0_0_40px_rgba(63,224,138,0.35)] hover:shadow-[0_0_60px_rgba(63,224,138,0.55)] transition-shadow"
          >
            DM ME ON INSTAGRAM <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
          <button
            onClick={share}
            className="inline-flex items-center gap-3 px-8 py-4 border border-bronze hover:border-gold text-[#DCE5E0] text-[11px] font-medium tracking-[0.24em] uppercase transition-colors"
          >
            {copied ? 'LINK COPIED ✓' : 'SHARE THIS PORTFOLIO ✦'}
          </button>
        </motion.div>

        <motion.div variants={fadeUp} className="grid sm:grid-cols-3 gap-px mt-20 bg-bronze/20 border border-bronze/20 text-left">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-black p-6 flex items-center justify-between hover:bg-[#0a120e] transition-colors"
            >
              <div>
                <p className="font-display text-3xl text-white group-hover:text-[#D9FBE8] transition-colors">{l.name}</p>
                <p className="font-mono text-[10px] tracking-[0.15em] text-bronze mt-1">{l.handle}</p>
              </div>
              <span className="text-gold text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </a>
          ))}
        </motion.div>

        <motion.p variants={fadeUp} className="font-mono text-[10px] tracking-[0.3em] text-bronze/70 mt-10">
          PSST… TYPE <span className="text-gold">“PROMPT”</span> ANYWHERE ON THIS PAGE
        </motion.p>
      </motion.div>

      <footer className="relative max-w-7xl mx-auto mt-24 pt-8 border-t border-bronze/20 flex flex-col sm:flex-row items-center justify-between gap-6">
        <span className="text-[10px] tracking-[0.3em] uppercase text-sand">© 2026 {profile.fullName}</span>
        <Emblem className="w-16 h-16 opacity-80" />
        <a href="#" className="text-[10px] tracking-[0.3em] uppercase text-sand hover:text-cream">
          BACK TO TOP ↑
        </a>
      </footer>
      <p className="relative max-w-3xl mx-auto mt-6 text-center text-[9.5px] leading-relaxed tracking-[0.12em] text-sand/60">
        Avengers logo and “Avengers: Doomsday” © MARVEL / © Marvel Studios. A personal fan tribute, not
        affiliated with or endorsed by Marvel, Marvel Studios or Disney.
      </p>
    </section>
  );
};
