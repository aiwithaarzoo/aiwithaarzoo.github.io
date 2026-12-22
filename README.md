# Aarzoo Jalan · Cinematic Portfolio

Dark, emerald, film-style portfolio (React + Vite + Tailwind + Framer Motion + Lenis).
Hero layout follows lohithadamisetti123/cinematic-portfolio; all content is mine.

## Run

```bash
npm install
npm run dev
```

## Edit content

Everything you'd change is in `src/content.ts`: headline, tags, about text, projects, skills, journey, links.

## Still to do

- `socials.linkedin` in `src/content.ts`: put in your real LinkedIn URL.
- Hero video: `public/videos/hero.mp4` is your walking clip with you cut out (MediaPipe selfie segmentation,
  run in headless Chrome) and placed over `public/videos/hero-background.jpg`, with the original smoke kept as a
  green layer. Scripts to redo it with a new clip or background are in `tools/` (`run.cjs` makes masks,
  `composite.py` builds the video). Set `profile.heroVideo = ''` in `src/content.ts` for the photo stage instead.
- After deploying, re-make `public/og.jpg` if you change the hero (it's the WhatsApp/LinkedIn link preview).

## Built for sharing

- Film-intro preloader, gold cursor, film grain, smooth scroll, spotlight + dust hero.
- Secret: type **prompt** anywhere → confetti + a card sending people to DM "PROMPT" on Instagram.
- "Share this portfolio" button (native share sheet on phones, copy link on desktop).
- Open Graph / Twitter card tags so links look good when shared.

## Deploy

`npm run build` → upload `dist/` to Vercel, Netlify or GitHub Pages.

## Credits

Fonts from [Google Fonts](https://fonts.google.com): Bebas Neue, Montserrat, JetBrains Mono,
Cormorant Garamond, Herr Von Muellerhoff and Allura (SIL Open Font License).

### Marvel

The Avengers "A" logo in the hero background, and the name *Avengers: Doomsday*, are trademarks and
copyrighted works of **Marvel** and **Marvel Studios** (part of The Walt Disney Company), credited
here as their owners: © MARVEL / © Marvel Studios. All rights belong to them.

This is a personal, non-commercial fan tribute, made only to show my own work. It is **not
affiliated with, endorsed by or sponsored by Marvel, Marvel Studios or Disney**. No ownership of
these marks or artwork is claimed. If you are a rights holder and want anything changed or removed,
please contact me through [Instagram](https://www.instagram.com/aiwithaarzoo/) and I'll take it down
straight away.

## License

The code is free to use, change and share. The photos, video and writing are mine, so please swap in
your own. The Marvel logo, artwork and names are **not** covered by this licence; they belong to
Marvel and Marvel Studios and must not be reused from this repo.

