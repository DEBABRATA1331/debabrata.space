export type CategoryId = 'all' | 'prod' | 'lab' | 'ops' | 'rnd' | 'lead' | 'edu';

export type ArtKind = 'rings' | 'grid' | 'waves' | 'dots' | 'bars';

export interface WorkItem {
  id: string;
  t: string;
  k: string;
  d: string;
  c: Exclude<CategoryId, 'all'>;
  bg: string;
  a: ArtKind;
  dark?: boolean;
  u?: string;
  dd?: string;
}

export interface FeatureGroup {
  title: string;
  items: { bold?: string; text: string }[];
}

export interface BuildStat {
  value: string;
  label: string;
}

export interface BuildDeepDive {
  id: string;
  accent: string;
  title: string;
  tag: string;
  lede: string;
  cta?: { label: string; href: string };
  facts: BuildStat[];
  features?: FeatureGroup[];
  labs?: {
    title: string;
    tag: string;
    accent: string;
    bullets: string[];
    href: string;
    linkLabel: string;
  }[];
}

export interface TimelineRow {
  org: string;
  role: string;
  start: number;
  end: number;
  pink: boolean;
}

export interface ExperienceItem {
  role: string;
  meta: string;
  bullets: string[];
}

export interface EducationItem {
  title: string;
  detail: string;
}

/* Edit these to update or hide contact links. Empty values are omitted. */
export const CONTACT_CONFIG = {
  email: 'debabratasahoo1331@gmail.com',
  linkedin: 'https://www.linkedin.com/in/debabrata-sahoo-ieee1331/',
  instagram: 'https://instagram.com/dev_1331_',
  github: '',
  resume: '',
};

export const CATEGORIES: [CategoryId, string][] = [
  ['all', 'Featured'],
  ['prod', 'Product developments'],
  ['lab', 'EdTech labs'],
  ['ops', 'Operations'],
  ['rnd', 'Product R&D'],
  ['lead', 'Leadership'],
  ['edu', 'Education'],
];

export const CLIENTS = [
  'CRAZINOS',
  'ELEVEN HERTZ',
  'PBL VENTURE',
  'SIEMENS HEALTHINEERS',
  'IEEE',
  'IIT MADRAS',
];

export const WORKS: WorkItem[] = [
  {
    id: 'crazinos',
    t: 'Crazinos',
    k: 'Head of Business Operations · Sep 2026–now',
    d: 'Running operations for Eleven Hertz’s STEM toy and app brand: product pipeline, vendors, warehouse and external tech teams.',
    c: 'ops',
    bg: '#ff2a5c',
    a: 'rings',
  },
  {
    id: 'rage',
    t: 'RAGE Beat the Wall',
    k: 'Product · ragebeat.space',
    d: 'A browser race game: move your pawn across the grid and drop walls to block rivals. 1v1, 4-player and 5-player Pentagon modes.',
    c: 'prod',
    bg: '#ff6a00',
    a: 'bars',
    u: 'https://www.ragebeat.space',
    dd: '#d-rage',
  },
  {
    id: 'ipl',
    t: 'IPL Auction Live',
    k: 'Product · ipl-auction-rose-chi.vercel.app',
    d: 'A live multiplayer IPL auction room: one host, friends join, real IPL rules, ₹130 Cr purses and a bid clock.',
    c: 'prod',
    bg: '#070b1a',
    a: 'rings',
    u: 'https://ipl-auction-rose-chi.vercel.app',
    dd: '#d-ipl',
  },
  {
    id: 'upmark',
    t: 'Upmark Curve',
    k: 'Product · upmarkcurve.com',
    d: '“The Trip Hisab”: split group bills, run a shared kitty, chat live and plan multi-stop routes with time estimates.',
    c: 'prod',
    bg: '#1d4bff',
    a: 'waves',
    u: 'https://upmarkcurve.com',
    dd: '#d-upmark',
  },
  {
    id: 'hockey',
    t: 'String Hockey 3-in-1',
    k: 'Product R&D · case study below',
    d: 'One board, three games: string hockey on the front, mini checkers and paper cricket on the back, aimed at ₹599.',
    c: 'rnd',
    bg: '#7b2cff',
    a: 'rings',
    u: '#hockey',
  },
  {
    id: 'siemens',
    t: 'Siemens Healthineers',
    k: 'Digital & Automation Intern · R&D Bengaluru · May–Jul 2025',
    d: 'Built an SBOM comparison and reporting tool that automates vendor and component compliance checks.',
    c: 'rnd',
    bg: '#0a8f84',
    a: 'waves',
    u: '#exp',
  },
  {
    id: 'mathverse',
    t: 'MathVerse 6',
    k: 'EdTech lab · mathdemo-gk5r.vercel.app',
    d: 'Class 6 patterns in maths, NCERT Ganita Prakash: 7 interactive labs, games, a storybook and rule-prediction tests.',
    c: 'lab',
    bg: '#ffb400',
    a: 'dots',
    dark: true,
    u: 'https://mathdemo-gk5r.vercel.app',
    dd: '#d-labs',
  },
  {
    id: 'pbl',
    t: 'PBL Venture',
    k: 'Product Developer & R&D Manager · Mar–Aug 2026',
    d: 'Owned product development and R&D for STEM kits and toys, from costing to vendor sampling.',
    c: 'rnd',
    bg: '#111114',
    a: 'grid',
    u: '#exp',
  },
  {
    id: 'cell',
    t: 'Cell Biology Lab',
    k: 'EdTech lab · cell-virid.vercel.app',
    d: 'NCERT Class 9, Chapter 2 as a virtual lab: microscopy, osmosis, staining, organelles, mitosis and a 16-question practice set.',
    c: 'lab',
    bg: '#00a862',
    a: 'dots',
    u: 'https://cell-virid.vercel.app',
    dd: '#d-labs',
  },
  {
    id: 'optics',
    t: 'Optics Ray Studio',
    k: 'EdTech lab · opticsxyzed.vercel.app',
    d: 'Concave and convex mirror ray tracing with NCERT presets and the mirror formula worked step by step.',
    c: 'lab',
    bg: '#0b6bd6',
    a: 'waves',
    u: 'https://opticsxyzed.vercel.app',
    dd: '#d-labs',
  },
  {
    id: 'oceans',
    t: 'Oceans & Continents',
    k: 'Sample curriculum · Grade 6 · Canva',
    d: 'A sample Grade 6 geography curriculum on oceans and continents, designed in Canva.',
    c: 'lab',
    bg: '#0a8fb0',
    a: 'waves',
    u: 'https://canva.link/152ugjjcguzfmqr',
  },
  {
    id: 'crazyblock',
    t: 'CrazyBlock',
    k: 'Product · crazy-e-jinga.vercel.app',
    d: 'A 3D e-blocks tower game you can play with hand gestures: pinch in the air to pull and place blocks. Score-based tournament, daily challenge and leaderboard.',
    c: 'prod',
    bg: '#ffb400',
    a: 'bars',
    dark: true,
    u: 'https://crazy-e-jinga.vercel.app/',
    dd: '#d-jinga',
  },
  {
    id: 'intern-pod',
    t: 'Intern pod',
    k: 'Team lead · Crazinos',
    d: 'Leading ten interns across tech, content, games and app innovation, with SOPs and KPI reviews.',
    c: 'lead',
    bg: '#2b2b33',
    a: 'dots',
  },
  {
    id: 'crazinos-daily',
    t: 'Crazinos Daily',
    k: 'Product · warehouse app',
    d: 'Daily order tracking for the dispatch team, growing toward label QR scanning and reports.',
    c: 'prod',
    bg: '#00a862',
    a: 'grid',
  },
  {
    id: 'ai-content',
    t: 'AI content engine',
    k: 'Gemini Gems automation',
    d: 'Automated content drafting and workflow tracing for a 36M+ subscriber brand.',
    c: 'ops',
    bg: '#e8381b',
    a: 'waves',
  },
  {
    id: 'ieee',
    t: 'IEEE VSSUT SB',
    k: 'Past Chair',
    d: 'Led the student branch: events, members and technical programmes.',
    c: 'lead',
    bg: '#00629b',
    a: 'rings',
  },
  {
    id: 'vssut',
    t: 'VSSUT Burla',
    k: 'B.Tech ETC · 2022–2026 · CGPA 7.65',
    d: 'Electronics & Telecommunication engineering.',
    c: 'edu',
    bg: '#2b2b33',
    a: 'grid',
  },
  {
    id: 'iitm',
    t: 'IIT Madras',
    k: 'BS Data Science · Foundation · 2023–2025',
    d: 'Foundation level of the BS in Data Science & Applications.',
    c: 'edu',
    bg: '#8a1538',
    a: 'dots',
  },
];

/* stage positions (% of stage), width, two rotations */
export const STAGE_POSITIONS: [number, number, number, number, number][] = [
  [16, 14, 190, -8, 4],
  [70, 12, 180, 6, -5],
  [76, 58, 170, -4, 7],
  [23, 50, 160, 7, -6],
  [38, 74, 150, -10, 3],
  [60, 80, 150, 8, -4],
  [86, 30, 130, -6, 6],
  [5, 30, 120, 9, -3],
];

export const BUILDS: BuildDeepDive[] = [
  {
    id: 'd-rage',
    accent: '#ff6a00',
    title: 'RAGE Beat the Wall',
    tag: 'Multiplayer strategy race game · ragebeat.space',
    lede: 'My take on the 1970s Blockade board game, rebuilt for phones and friends: race your pawn to the far side while walling everyone else in.',
    cta: { label: 'Play at ragebeat.space ↗', href: 'https://www.ragebeat.space' },
    facts: [
      { value: '3', label: 'modes: 1v1, 4-player, Pentagon' },
      { value: '10', label: 'walls per player' },
      { value: '5', label: 'rank titles to unlock' },
    ],
    features: [
      {
        title: 'How it plays',
        items: [
          { text: 'Each turn: move one step or place a wall, never both' },
          { text: 'Single-step moves, no corner steps' },
          { text: 'Rival’s home row shown in its own colour' },
          { text: '1v1, 4-player and the 5-player ', bold: 'Pentagon' },
        ],
      },
      {
        title: 'Competitive layer',
        items: [
          { text: 'Chess.com-style ratings on every multiplayer match' },
          { text: 'Global leaderboard and a per-match ', bold: 'IQ score' },
          { text: 'Daily streak map and task bar' },
          { text: 'Monthly seasons that soften ratings on the 1st' },
        ],
      },
      {
        title: 'Rank titles',
        items: [
          { bold: 'Crazy Monk', text: ': 10 matches with friends' },
          { bold: 'Rage Sage', text: ': cross 500 rating' },
          { bold: 'Mad Mystic', text: ': 75/100 IQ in a match' },
          { bold: 'Savage Saint', text: ': top 1000 global after 25 days' },
          { bold: 'Chaos God', text: ': 1000+ rating' },
        ],
      },
      {
        title: 'The RAGE family',
        items: [
          { bold: 'RAGE Pen', text: ': pen fight, best of 7, three one-time powers, link-share multiplayer' },
          { bold: 'RAGE Chor', text: ': Raja Mantri Chor Sipahi with voice chat and new scoring' },
          { text: 'Book cricket, dots and boxes, tic-tac-toe for streaks' },
          { text: 'Stack: Google login, Firebase, winner share cards' },
        ],
      },
    ],
  },
  {
    id: 'd-ipl',
    accent: '#2a4bd8',
    title: 'IPL Auction Live',
    tag: 'Real-time multiplayer auction room · Vercel',
    lede: 'Built because my friends and I run IPL auctions every season. One person hosts, everyone joins from their phone, and the bidding war plays out live with real IPL rules.',
    cta: { label: 'Open the auction room ↗', href: 'https://ipl-auction-rose-chi.vercel.app' },
    facts: [
      { value: '₹130 Cr', label: 'purse per team' },
      { value: '20–60 s', label: 'host-set bid timer' },
      { value: '3', label: 'base-price tiers' },
    ],
    features: [
      {
        title: 'Room setup',
        items: [
          { text: 'One admin hosts, friends join the live room' },
          { text: 'Real IPL auction rules, retention optional' },
          { text: 'Host sets the bid clock from 20 seconds to 1 minute' },
          { text: 'Made for groups of 5–6 friends' },
        ],
      },
      {
        title: 'Two formats',
        items: [
          { bold: 'Classic', text: ': full squads, ₹130 Cr purse' },
          { bold: 'Elite', text: ': 12 players per team, ₹100 Cr purse, for a faster night' },
        ],
      },
      {
        title: 'Player pool',
        items: [
          { text: 'India, including domestic SMAT talent' },
          { text: 'All 7 Test-playing overseas nations' },
          { text: 'Associate-nation players' },
        ],
      },
      {
        title: 'Base prices',
        items: [
          { bold: 'Marquee', text: ': ₹2 Cr' },
          { bold: 'Semi-marquee', text: ': ₹1 Cr' },
          { bold: 'Everyone else', text: ', incl. domestic stars: ₹75 L' },
          { text: 'Final squads download as a PDF' },
        ],
      },
    ],
  },
  {
    id: 'd-upmark',
    accent: '#1d4bff',
    title: 'Upmark Curve',
    tag: '“The Trip Hisab” · group travel hub · upmarkcurve.com',
    lede: 'Every group trip ends in a messy “who owes whom” chat. Upmark Curve tracks the money, the route and the plans in one private trip room.',
    cta: { label: 'Visit upmarkcurve.com ↗', href: 'https://upmarkcurve.com' },
    facts: [
      { value: '6', label: 'currencies' },
      { value: '6', label: 'travel modes for ETAs' },
      { value: '6-char', label: 'invite codes' },
    ],
    features: [
      {
        title: 'Split bills',
        items: [
          { text: 'Group or personal expenses with payer, members, category, date and notes' },
          { text: 'Live per-person share as you type' },
          { text: 'Spend overview, category breakdown and a full log' },
          { text: 'Per-friend itemised reports, shareable on WhatsApp' },
        ],
      },
      {
        title: 'Settle up',
        items: [
          { bold: 'Who pays whom', text: ' with minimum-transfer settlement plans' },
          { text: 'Record settlements by UPI or cash with a reference note' },
          { text: 'Settlement history kept' },
        ],
      },
      {
        title: 'Group kitty',
        items: [
          { text: 'A shared cash pool for tolls, snacks, fuel and tickets' },
          { text: 'Deposit, withdraw or adjust, each logged in its own ledger' },
        ],
      },
      {
        title: 'Route & time',
        items: [
          { text: 'Add stops by search or by tapping a Google map' },
          { text: 'Speeds per mode: road, expressway, hills, train, flight, trek' },
          { text: 'Total distance, travel time and an ETA timeline' },
          { text: 'Notes, bookings, PNRs and checklists per trip' },
        ],
      },
      {
        title: 'Together, privately',
        items: [
          { text: 'Invite-only trips via link or 6-character code' },
          { text: 'Add friends by name first; they claim it on joining' },
          { text: 'Live trip chat for plans and bills' },
        ],
      },
      {
        title: 'Your data',
        items: [
          { text: 'Excel/CSV export and JSON backup' },
          { text: 'Optional live mirror to Google Sheets' },
          { text: '₹, $, €, £, AED and THB' },
        ],
      },
    ],
  },
  {
    id: 'd-labs',
    accent: '#00a862',
    title: 'EdTech virtual labs',
    tag: 'NCERT-aligned interactive learning · Classes 6 and 9',
    lede: 'Textbook chapters turned into things students can poke, drag and test. Each lab follows the NCERT chapter closely so teachers can use it in class.',
    facts: [
      { value: '4', label: 'learning builds' },
      { value: '7', label: 'maths labs in MathVerse' },
      { value: '16', label: 'NCERT questions practised in the cell lab' },
    ],
    labs: [
      {
        title: 'Cell: The Building Block of Life',
        tag: 'Class 9 Science, Chapter 2',
        accent: '#00a862',
        bullets: [
          'Seven sections from cell size and microscopy to cell theory',
          'Potato osmosis, onion-peel and cheek-cell staining, plasmolysis',
          'Prokaryotic vs plant vs animal cells, organelles, ER–Golgi path',
          'Onion root-tip mitosis, mitosis vs meiosis, apoptosis and tumour growth',
          'Practice for NCERT Questions 1–16 with step-by-step solutions',
        ],
        href: 'https://cell-virid.vercel.app',
        linkLabel: 'cell-virid.vercel.app ↗',
      },
      {
        title: 'Mirror Ray Tracing Studio',
        tag: 'Light: reflection and refraction',
        accent: '#0b6bd6',
        bullets: [
          'Live image formation for concave and convex mirrors',
          'One-tap NCERT presets: beyond C, at C, between C and F, at F, between P and F',
          'Toggle the four principal rays and dashed virtual extensions',
          'Auto classification of image position, size and nature',
          'Sign convention and mirror formula worked step by step, with magnification',
        ],
        href: 'https://opticsxyzed.vercel.app',
        linkLabel: 'opticsxyzed.vercel.app ↗',
      },
      {
        title: 'MathVerse 6',
        tag: 'Class 6 Ganita Prakash, Chapter 1: Patterns',
        accent: '#ffb400',
        bullets: [
          'Seven interactive whiteboard labs',
          'Triangular and square dot numbers, Koch snowflake fractal generator',
          'Virahānka (Fibonacci) sequence and an L-shape proof that odd sums make n²',
          'Daily riddle with XP, an illustrated storybook edition',
          'Pattern Builder and Memory Match games, easy-to-hard rule tests',
        ],
        href: 'https://mathdemo-gk5r.vercel.app',
        linkLabel: 'mathdemo-gk5r.vercel.app ↗',
      },
      {
        title: 'Oceans & Continents',
        tag: 'Sample curriculum, Grade 6 geography',
        accent: '#0a8fb0',
        bullets: [
          'A sample unit plan on the world’s oceans and continents',
          'Designed in Canva as a ready-to-teach curriculum sample',
        ],
        href: 'https://canva.link/152ugjjcguzfmqr',
        linkLabel: 'Open in Canva ↗',
      },
    ],
  },
  {
    id: 'd-jinga',
    accent: '#e0a000',
    title: 'CrazyBlock',
    tag: 'e-Blocks Tournament · 3D stacking game with hand-gesture control',
    lede: 'The classic wooden block tower, rebuilt as a score-based tournament you can play without touching the screen: your webcam tracks your hand and a pinch picks up or places a block.',
    cta: { label: 'Play CrazyBlock ↗', href: 'https://crazy-e-jinga.vercel.app/' },
    facts: [
      { value: 'Pinch', label: 'to pick up and place' },
      { value: '4', label: 'ways to play' },
      { value: '3D', label: 'tower in a studio scene' },
    ],
    features: [
      {
        title: 'Hand-gesture control',
        items: [
          { text: 'Camera-based hand tracking, right in the browser' },
          { bold: 'Pinch', text: ' to grab a block, pinch again to place it' },
        ],
      },
      {
        title: 'Ways to play',
        items: [
          { bold: 'Pass & Play', text: ' with friends on one device' },
          { bold: 'Play with Amit Bhai', text: ', a computer opponent' },
          { bold: 'Daily Challenge', text: ' for a fresh run each day' },
          { bold: 'Leaderboard', text: ' for tournament scores' },
        ],
      },
      {
        title: 'Story-led onboarding',
        items: [
          { text: 'A short four-card story intro in Hinglish sets up the challenge' },
          { text: 'Theme: focus, balance and strategy' },
          { text: 'Skippable for returning players' },
        ],
      },
      {
        title: 'Scoring',
        items: [
          { text: 'Score-based tournament instead of a single win or loss' },
          { text: 'How-to-play guide built in' },
        ],
      },
    ],
  },
];

export const HOCKEY_SPECS: [string, string][] = [
  ['Board size', '58.5 × 30 × 3 cm'],
  ['Weight', '975 g'],
  [
    'Front',
    'Wood-look base, wooden frame, centre divider, two strings, purple arrows and “STRING HOCKEY” print',
  ],
  [
    'Back (new)',
    'One sticker: mini checkers on one half, paper cricket with an arrowhead spinner on the other',
  ],
  ['Add-on budget', '₹10–15 per unit'],
];

export const HOCKEY_STEPS: { title: string; body: string }[] = [
  {
    title: 'Find the dead space',
    body: 'The back of the base is a flat, unused surface the customer already pays for.',
  },
  {
    title: 'Pick games that fit a sticker',
    body: 'Checkers needs only a square grid; paper cricket needs only a printed field and a simple arrow mechanism.',
  },
  {
    title: 'Lead with cricket',
    body: 'Cricket is the hook that moves this audience to buy, so it gets equal billing with hockey.',
  },
  {
    title: 'Hold the cost line',
    body: 'Extras stay within ₹10–15 a unit, so a ₹49 price step stays mostly margin.',
  },
];

export const ABOUT_STATS: { value: string; label: string }[] = [
  { value: '10', label: 'interns led across four tracks' },
  { value: '36M+', label: 'subscriber channel behind the brand' },
  { value: '7.65', label: 'B.Tech CGPA, ETC, VSSUT' },
  { value: 'Chair', label: 'IEEE VSSUT Student Branch (past)' },
];

export const TIMELINE_ROWS: TimelineRow[] = [
  { org: 'VSSUT Burla', role: 'B.Tech ETC', start: 2022.6, end: 2026.5, pink: false },
  { org: 'IIT Madras', role: 'BS DS foundation', start: 2023.4, end: 2025.5, pink: false },
  { org: 'Siemens Healthineers', role: 'Intern', start: 2025.33, end: 2025.58, pink: false },
  { org: 'PBL Venture', role: 'Product & R&D', start: 2026.17, end: 2026.67, pink: true },
  { org: 'Crazinos', role: 'Head of Ops', start: 2026.67, end: 2026.95, pink: true },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Head of Business Operations',
    meta: 'Crazinos (Eleven Hertz Pvt. Ltd.) · Sep 2026 – now',
    bullets: [
      'Run day-to-day operations for the STEM toy and app brand behind Crazy XYZ.',
      'Lead a team of 10 interns across tech, content, games and app innovation.',
      'Coordinate external tech teams and keep their delivery on a shared task sheet.',
      'Automate content creation with Gemini Gems and build games and tools by vibe coding.',
      'Lead product rework such as the String Hockey 3-in-1 (case study above).',
    ],
  },
  {
    role: 'Product Developer & R&D Manager',
    meta: 'PBL Venture · Mar 2026 – Aug 2026',
    bullets: [
      'Owned product development and R&D for STEM kits and toys.',
      'Took products from concept and costing through vendor sampling.',
    ],
  },
  {
    role: 'Digital & Automation Intern',
    meta: 'Siemens Healthineers R&D, Bengaluru · May 2025 – Jul 2025',
    bullets: [
      'Identified UI and process friction points through task analysis and behavioural observation, working alongside engineering, design and vendor stakeholders.',
      'Built an SBOM (Software Bill of Materials) comparison and reporting tool, automating vendor and component compliance validation and reducing manual audit effort.',
      'Operated within structured SDLC and compliance processes, validating tool outputs in controlled environments.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: 'B.Tech, Electronics & Telecommunication',
    detail: 'VSSUT Burla · 2022–2026 · CGPA 7.65',
  },
  {
    title: 'BS in Data Science & Applications, Foundation',
    detail: 'IIT Madras · 2023–2025',
  },
  {
    title: 'Past Chair, IEEE VSSUT Student Branch',
    detail: 'Led the branch during university',
  },
];
