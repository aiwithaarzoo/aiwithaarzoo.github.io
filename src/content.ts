// ─────────────────────────────────────────────────────────────
//  ALL PORTFOLIO TEXT LIVES HERE. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: 'Aarzoo',
  fullName: 'Aarzoo Jalan',
  logo: 'AARZOO.',
  role: 'AI Engineering Manager',
  handle: '@aiwithaarzoo',
  location: 'India',
  // Hero background clip (muted, looping). Set to '' to go back to the animated photo stage.
  heroVideo: 'videos/hero.mp4',
  heroPoster: 'videos/hero-poster.jpg',
  // Optional layer drawn over the video's edges ('' = none). The background is baked into hero.mp4.
  heroOverlay: '',
};

export const hero = {
  headline: ['I MAKE', 'AI FEEL LIKE', 'SUPERPOWERS'],
  tags: ['AI ENGINEERING MANAGER', 'AI CREATOR', 'IIT JODHPUR'],
  description: [
    'I decode the AI news that matters and build wild things with a single prompt.',
    'No homework, no jargon. Just superpowers you can use tonight.',
  ],
  quote: ['IF IT CAN BE BUILT WITH ONE PROMPT,', "I'LL SHOW YOU HOW."],
};

export const socials = {
  instagram: 'https://www.instagram.com/aiwithaarzoo',
  github: 'https://github.com/aiwithaarzoo',
  linkedin: 'https://www.linkedin.com/in/aarzoojalan/',
  email: '', // optional, e.g. 'hello@yourdomain.com'
};

export const marquee = [
  'AI NEWS',
  'ONE-PROMPT BUILDS',
  'AGENTS',
  'MCP',
  'CLAUDE CODE',
  'ANTIGRAVITY',
  'CREATIVE CODING',
  'STAY CURIOUS',
];

export const about = {
  title: ['ENGINEER BY DAY.', 'AI STORYTELLER', 'BY NIGHT.'],
  body: [
    "Hi, I'm Aarzoo, an AI Engineering Manager from IIT Jodhpur who got a little obsessed with what AI can really do.",
    'I lead teams that ship agents and LLM tooling into production, and on @aiwithaarzoo I turn that obsession into fact-checked AI news and things anyone can build with one prompt, always tested first.',
  ],
  stats: [
    { value: '48+', label: 'AI tools in my stack' },
    { value: '1', label: 'Prompt is all you need' },
    { value: '2×', label: 'New builds every week' },
    { value: '∞', label: 'Curiosity, daily' },
  ],
};

export const projects: {
  title: string;
  kicker: string;
  description: string;
  tags: string[];
  metric: { label: string; value: string };
  // Real recording of the project (public/previews/<name>.mp4 + .webp poster)
  preview: string;
  // Instagram reel for the build
  reel: string;
}[] = [
  {
    title: 'Animated ASCII Portrait',
    kicker: 'ONE-PROMPT BUILD',
    description:
      'Turn any photo into a living portrait of glowing ASCII characters that breathes, blinks and follows your cursor. One prompt, zero setup.',
    tags: ['JavaScript', 'Canvas', 'Generative'],
    metric: { label: 'Prompt count', value: '1' },
    preview: 'ascii',
    reel: 'https://www.instagram.com/reel/DgUXTCpSCGi/',
  },
  {
    title: 'Drone Show Portrait',
    kicker: 'ONE-PROMPT BUILD',
    description:
      'One prompt for any AI coding tool (Claude Code, Antigravity, Cursor) that turns your photo into a night-sky drone light show.',
    tags: ['Particles', 'Canvas', 'Prompting'],
    metric: { label: 'Works in', value: 'Any AI IDE' },
    preview: 'drone',
    reel: 'https://www.instagram.com/reel/DgZe7c3yPw7/',
  },
  {
    title: 'GitHub Profile Makeover',
    kicker: 'ONE-PROMPT BUILD',
    description:
      'Turn one photo into a dreamy, animated GitHub profile: thousands of glowing dots fly into your portrait while your name types itself in, beside stats that refresh daily.',
    tags: ['Python', 'Animated SVG', 'GitHub Actions'],
    metric: { label: 'Stats refresh', value: 'Daily' },
    preview: 'github',
    reel: 'https://www.instagram.com/reel/DgmZ-FxP2qE/',
  },
  {
    title: 'Cupid String Portrait',
    kicker: 'VALENTINE DROP',
    description:
      'A crew of tiny cupids weaves your photo out of colourful threads in a night sky, then one stays behind to write your name in glowing script.',
    tags: ['Thread Art', 'Canvas', 'Animation'],
    metric: { label: 'Stitched by', value: 'Cupids' },
    preview: 'cupid',
    reel: 'https://www.instagram.com/reel/DgwqiOKS2Jf/',
  },
];

export const skills = [
  {
    title: 'AI AGENTS & MCP',
    badge: 'ORCHESTRATION',
    items: ['Claude Code', 'MCP Servers', 'Agent Skills', 'Tool Use', 'Workflows'],
    description: 'Designing agents that plan, call tools and ship real work, from prototype to production.',
    stat: 'PROD-READY',
    span: 'lg:col-span-7',
  },
  {
    title: 'LLM TOOLING',
    badge: 'MODELS',
    items: ['Claude', 'Gemini', 'Antigravity', 'Cursor', 'Prompt Design'],
    description: 'Picking the right model for the job and squeezing everything out of it.',
    stat: '48+ TOOLS',
    span: 'lg:col-span-5',
  },
  {
    title: 'CREATIVE CODING',
    badge: 'VISUALS',
    items: ['Canvas', 'JavaScript', 'React', 'Generative Art', 'Animation'],
    description: 'Portraits made of characters, drones and thread. Code as a paintbrush.',
    stat: 'PIXEL-PERFECT',
    span: 'lg:col-span-5',
  },
  {
    title: 'ENGINEERING LEADERSHIP',
    badge: 'TEAMS',
    items: ['AI Strategy', 'Delivery', 'Mentoring', 'Architecture', 'AI-DLC'],
    description: 'Leading engineers to adopt AI across the whole lifecycle, not just the demo.',
    stat: 'MANAGER',
    span: 'lg:col-span-7',
  },
];

export const journey = [
  {
    period: 'NOW',
    title: 'AI Engineering Manager',
    org: 'Building with AI, at scale',
    description:
      'Leading teams that bring AI agents, LLM tooling and AI-driven development workflows into real products.',
  },
  {
    period: '2026',
    title: 'Creator, @aiwithaarzoo',
    org: 'Instagram · YouTube',
    description:
      'Launched a channel that decodes AI news and teaches one-prompt builds, twice a week each. Every build tested before it ships.',
  },
  {
    period: 'FOUNDATION',
    title: 'IIT Jodhpur',
    org: 'Indian Institute of Technology',
    description: 'Where the engineering foundation, and the habit of asking "but how does it actually work?", started.',
  },
];
