export type PortfolioMode = 'all' | 'dev' | 'culture';

export const LIVE_CONFIG = {
  githubUsername: 'dhanushlnaik',
  // Join discord.gg/lanyard and paste your 18-digit Discord User ID below for live Spotify + Discord status:
  discordUserId: '',
};

export interface DevProject {
  id: string;
  num: string;
  title: string;
  tagline: string;
  category: string;
  tabColor: string;
  tabTextColor: string;
  cardBg: string;
  cardText: string;
  year: string;
  role: string;
  stack: string[];
  summary: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  badge?: string;
  previewImage: string;
}

export interface CreativePiece {
  id: string;
  title: string;
  kind: string;
  image: string;
  caption: string;
  note: string;
  tilt: number;
}

export interface BlogPost {
  id: string;
  num: string;
  title: string;
  description: string;
  image: string;
  date: string;
  source?: string;
  externalUrl?: string;
  tags: string[];
  mode: 'dev' | 'culture';
  sections: { heading: string; body: string }[];
}

export const PILLARS = [
  {
    id: 'dev',
    label: 'Code & Web3',
    note: 'next.js, rust, ethereum tooling',
    bg: '#f8e6a0',
    ink: '#1a1817',
    icon: '⚡',
  },
  {
    id: 'creative',
    label: 'Visuals & Edits',
    note: 'posters, branding, premiere pro',
    bg: '#f4d9d7',
    ink: '#1a1817',
    icon: '✂️',
  },
  {
    id: 'culture',
    label: 'Pop Culture',
    note: 'cinema, anime, music, trivia',
    bg: '#e7dce6',
    ink: '#1a1817',
    icon: '💿',
  },
  {
    id: 'community',
    label: 'Community',
    note: '45k+ discord, devcon, open source',
    bg: '#d7e3f4',
    ink: '#1a1817',
    icon: '◈',
  },
] as const;

export const DEV_PROJECTS: DevProject[] = [
  {
    id: 'ethquest',
    num: '01',
    title: 'ETHQuest',
    tagline: 'pixel-art RPG built for the EIPsInsight booth at Devcon 8. all 392 EIPs as collectible cards + duels.',
    category: 'Web3 · Pixel Game',
    tabColor: '#f2c94c',
    tabTextColor: '#1a1817',
    cardBg: '#f6d878',
    cardText: '#1a1817',
    year: '2026',
    role: 'Built the whole thing',
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'PostgreSQL', 'Passkeys'],
    summary:
      'A pixel-art game built for the EIPsInsight booth at Devcon 8. Quests about Ethereum standards, all 392 EIPs turned into collectible cards, and live card duels.',
    highlights: [
      'Turned 392 dry Ethereum Improvement Proposals into playable, collectible cards.',
      'Passkey auth + real-time booth leaderboard for Devcon 8 attendees.',
    ],
    liveUrl: 'https://www.tatsuik.xyz/play',
    repoUrl: 'https://github.com/dhanushlnaik/ethquest',
    badge: 'DEVCON 8',
    previewImage: '/assets/projects/ethquest.jpg',
  },
  {
    id: 'bloblens',
    num: '02',
    title: 'BlobLens',
    tagline: 'live EIP-4844 blob analytics. indexes every block with a custom Rust Reth ExEx into ClickHouse.',
    category: 'Ethereum · Data',
    tabColor: '#b8332a',
    tabTextColor: '#ffffff',
    cardBg: '#ffffff',
    cardText: '#1a1817',
    year: '2026',
    role: 'Built at Avarch',
    stack: ['Rust', 'Reth ExEx', 'ClickHouse', 'Next.js 16', 'PostgreSQL'],
    summary:
      'Live analytics for Ethereum blobs (EIP-4844): blob fees, rollup usage, mempool, and MEV. Custom Rust Reth execution extension feeding ClickHouse.',
    highlights: [
      'Indexes every Ethereum block via a custom Rust Reth ExEx.',
      'Tracks L2 rollup blob footprints and fee spikes without the usual explorer clutter.',
    ],
    liveUrl: 'https://bloblens.com/',
    repoUrl: 'https://github.com/dhanushlnaik/blob_lens',
    badge: 'EIP-4844',
    previewImage: '/assets/projects/bloblens.jpg',
  },
  {
    id: 'eipsinsight',
    num: '03',
    title: 'EIPsInsight',
    tagline: 'tracks EIPs, ERCs & RIPs so you don’t have to dig through 500 GitHub PRs.',
    category: 'Ethereum · Analytics',
    tabColor: '#2f54eb',
    tabTextColor: '#ffffff',
    cardBg: '#1a1817',
    cardText: '#f7f4ed',
    year: '2023–26',
    role: 'Developer at Avarch',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Prisma'],
    summary:
      'Tracks EIPs, ERCs, and RIPs: proposal status, network upgrade timelines, and editor activity. Built to make Ethereum governance actually readable.',
    highlights: [
      'Live status, author & editor analytics across core Ethereum upgrades.',
      'Used by researchers, client teams, and contributors across the ecosystem.',
    ],
    liveUrl: 'https://eipsinsight.com/',
    badge: 'PUBLIC GOOD',
    previewImage: '/assets/projects/eipsinsight.jpg',
  },
  {
    id: 'clockthatdaily',
    num: '04',
    title: 'ClockThatDaily',
    tagline: '4-minute daily quiz for the chronically online (Emojidle, Bad Plot, Soundbite, Cluster).',
    category: 'Daily Game',
    tabColor: '#e7dce6',
    tabTextColor: '#1a1817',
    cardBg: '#252120',
    cardText: '#f7f4ed',
    year: '2026',
    role: 'Creator',
    stack: ['Next.js', 'TypeScript', 'Vercel'],
    summary:
      'A daily 4-minute quiz on internet and pop culture with four mini-games (Emojidle, Bad Plot, Soundbite, and Cluster), plus streaks and a leaderboard.',
    highlights: [
      'Four distinct daily pop-culture game modes in under 4 minutes.',
      'Built for shareable scorecards and zero-friction daily play.',
    ],
    liveUrl: 'https://clockthatdaily.com/',
    badge: 'POP CULTURE',
    previewImage: '/assets/projects/clockthatdaily.jpg',
  },
  {
    id: 'soltrac',
    num: '05',
    title: 'SolTrac',
    tagline: 'tells you if a Solana tx will fail before you send it, why, and how to fix it.',
    category: 'Solana · Tooling',
    tabColor: '#b7dcc4',
    tabTextColor: '#1a1817',
    cardBg: '#ffffff',
    cardText: '#1a1817',
    year: '2026',
    role: 'Creator',
    stack: ['TypeScript', 'Solana', 'Next.js', 'SDK', 'CLI'],
    summary:
      'Simulates Solana transactions before broadcast, explains failures in plain English, and ships as a web app, SDK, and CLI.',
    highlights: [
      'Catches failing instructions and accounts before wasting fees.',
      'Available as an npm SDK, CLI tool, and web playground.',
    ],
    liveUrl: 'https://soltracweb.vercel.app/',
    repoUrl: 'https://github.com/dhanushlnaik/soltrac',
    badge: 'SDK + CLI',
    previewImage: '/assets/projects/soltrac.jpg',
  },
];

export const CREATIVE_PIECES: CreativePiece[] = [
  {
    id: 'blond-poster',
    title: 'blond (dhanush edition)',
    kind: 'Poster',
    image: '/assets/dhanush/blond-album-poster-dhanush.png',
    caption: 'Frank Ocean homage · crimson & archival paper',
    note: 'shot + graded',
    tilt: -2,
  },
  {
    id: 'damn-poster',
    title: 'DAMN. Reinterpretation',
    kind: 'Album Art',
    image: '/assets/graphics/damn_poster.jpg',
    caption: 'My own take on Kendrick’s DAMN. cover & typography',
    note: 'photoshop',
    tilt: 2,
  },
  {
    id: 'pyar-aur-tum',
    title: 'प्यार aur तुम',
    kind: 'Poster',
    image: '/assets/dhanush/pyar-aur-tum-poster.png',
    caption: 'Devanagari + Latin street-poster experiment',
    note: 'cutout + grain',
    tilt: -1.5,
  },
  {
    id: 'end-of-beginning',
    title: 'End of Beginning',
    kind: 'Farewell Poster',
    image: '/assets/graphics/endofbeginning.jpg',
    caption: 'Official farewell poster for the 2025 ISE batch',
    note: '2025',
    tilt: 1.5,
  },
  {
    id: 'animanga',
    title: 'Animanga Quiz',
    kind: 'Event Poster',
    image: '/assets/graphics/animanga-final.png',
    caption: 'Promotional poster for Grey Matter’s anime quiz',
    note: 'anime',
    tilt: -1,
  },
  {
    id: 'tatsui-k',
    title: 'TATSUI.K · Golden Hour',
    kind: 'Identity',
    image: '/assets/dhanush/tatsui-k-heart-hands-poster.png',
    caption: 'Editorial serif over warm evening light',
    note: 'tatsui.me',
    tilt: 1,
  },
];

export const VIDEO_FEATURE = {
  title: 'hackathons?',
  caption: 'A very normal vintage edit of Mumbai and hackathons.',
  thumbnail: 'https://img.youtube.com/vi/jI6S4UjSmWI/maxresdefault.jpg',
  url: 'https://www.youtube.com/watch?v=jI6S4UjSmWI',
  tools: 'Premiere Pro · DaVinci Resolve',
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'from-discord',
    num: '01',
    title: 'From Discord Bots to Fullstack Dev',
    description: 'how running a 45k-member Discord server got me into web dev.',
    image: '/assets/blog/from-dc.png',
    date: 'Mar 2025',
    tags: ['journey', 'discord', 'fullstack'],
    mode: 'dev',
    sections: [
      {
        heading: 'Python in 10th grade',
        body: 'I wrote my first Python in 10th grade, tried Android Studio with Java, and then became an admin of a 45,000+ member Discord server owned by a YouTuber with 4M+ subs.',
      },
      {
        heading: 'Learning on a big server',
        body: 'Running that server taught me how things break at scale, like what happens when 10,000 people ping the same bot at once (it’s not great 😭). Co-building Not Amy is where I first ran into APIs, rate limits, and async code before I knew the names for any of it.',
      },
      {
        heading: 'Moving to the web',
        body: 'From bots I moved to JavaScript, Next.js, TypeScript, and Node.js. I didn’t plan to become a fullstack dev; I just kept wanting to build the next piece of whatever I was working on.',
      },
    ],
  },
  {
    id: 'what-hackathons',
    num: '02',
    title: 'What Hackathons Taught Me About Building Under Pressure',
    description: 'four things i keep relearning at 4am.',
    image: '/assets/blog/hackthon.png',
    date: 'Mar 2025',
    tags: ['hackathons', 'shipping'],
    mode: 'dev',
    sections: [
      {
        heading: '1. Ideas are cheap',
        body: 'Everyone has a good idea in the first hour. Getting something people can actually use in 24 hours is where most teams fall apart. Cut everything that isn’t the core feature.',
      },
      {
        heading: '2. Ship ugly, fix later',
        body: 'Our project DeliverZip (parcel routing over existing bus and train networks) was built in a day and it worked. It wasn’t pretty, but it ran. Judges would much rather see it working than hear you explain it.',
      },
    ],
  },
  {
    id: 'what-blockchain',
    num: '03',
    title: 'What Working with Blockchain Companies Taught Me',
    description: 'notes from writing at EtherWorld and building at Avarch.',
    image: '/assets/blog/blockchain-journey.png',
    date: 'Jan 2025',
    tags: ['ethereum', 'work'],
    mode: 'dev',
    sections: [
      {
        heading: 'Ignore the hype',
        body: 'I started at EtherWorld writing about Ethereum. Explaining EIPs and consensus forced me to actually understand them. Later I joined Avarch LLC to build EIPsInsight and BlobLens.',
      },
      {
        heading: 'Make things easy to check',
        body: 'Working on public infrastructure made me care about transparency. If people can’t check what your system is doing, they shouldn’t have to trust it.',
      },
    ],
  },
  {
    id: 'building-straymate',
    num: '04',
    title: 'Building StrayMate',
    description: 'making a stray animal adoption app people actually finish using.',
    image: '/assets/blog/building-straymate.png',
    date: 'Feb 2025',
    tags: ['product', 'social impact'],
    mode: 'dev',
    sections: [
      {
        heading: 'Why I built it',
        body: 'Local rescue groups mostly coordinate over WhatsApp. I built StrayMate with Next.js, TypeScript, Prisma, and PostgreSQL so anyone could post a stray nearby in seconds.',
      },
      {
        heading: 'What was hard',
        body: 'I cut half the fields from the listing form after watching friends try to use it. Every extra field meant fewer people finished posting.',
      },
    ],
  },
  {
    id: 'my-first-shortfilm',
    num: '05',
    title: 'Making My First Short Film',
    description: 'a student meets his alter ego, and what editing taught me about UI.',
    image: '/assets/blog/short-film.png',
    date: 'Jul 2024',
    tags: ['film', 'editing', 'creative'],
    mode: 'culture',
    sections: [
      {
        heading: 'The idea',
        body: 'What if a student met his alter ego (confident, popular, everything he wished he was) and the twist is they’re the same person?',
      },
      {
        heading: 'Pacing in film = pacing in UI',
        body: 'I edited and graded it in Premiere Pro so the colours get colder as the character falls apart. If a scene or a screen holds people too long, they drift off.',
      },
    ],
  },
  {
    id: 'passing-the-torch',
    num: '06',
    title: 'Passing the Torch: The Mission Continues',
    description: 'how the Ethereum community stepped up to keep protocol visibility open.',
    image: '/assets/blog/etherworld-torch.png',
    date: 'Jul 2026',
    source: 'EtherWorld',
    externalUrl: 'https://etherworld.co/passing-the-torch-the-mission-continues/',
    tags: ['ethereum', 'governance', 'community'],
    mode: 'dev',
    sections: [
      {
        heading: 'Ecosystem continuity',
        body: 'Following the dissolution of the Ethereum Foundation’s Protocol Support team, the real test was whether open access to core upgrade tracking and AllCoreDevs visibility would hold.',
      },
      {
        heading: 'Decentralization in action',
        body: 'Tools like EIPsInsight and community groups like the ECH Institute stepped in to keep upgrade tracking, call streaming, and Meta EIP monitoring alive, proving Ethereum’s resilience comes from its distributed base of contributors.',
      },
    ],
  },
  {
    id: 'tornado-cash-ban',
    num: '07',
    title: 'US Government Banned Tornado Cash',
    description: 'OFAC sanctions, open-source code debates, and what happened after.',
    image: '/assets/blog/tornado-cash.png',
    date: 'EtherWorld',
    source: 'EtherWorld',
    externalUrl: 'https://etherworld.co/us-government-banned-tornado-cash/',
    tags: ['privacy', 'ethereum', 'policy'],
    mode: 'dev',
    sections: [
      {
        heading: 'The OFAC sanctions',
        body: 'When the U.S. Treasury blacklisted Tornado Cash in August 2022, it sparked one of the biggest debates in crypto: can immutable open-source smart contracts be sanctioned like a traditional company?',
      },
      {
        heading: 'Code, liability & lifting sanctions',
        body: 'From developer legal defense funds backed by Vitalik Buterin and the community to the eventual March 2025 removal of economic sanctions, the case reshaped how privacy tooling and open-source liability are argued.',
      },
    ],
  },
  {
    id: 'why-eip-7702-pulled-back',
    num: '08',
    title: 'Why EIP-7702 Delegations Pulled Back in Late 2026',
    description: '48% drop in Type-4 set-code txs, sweeper phishing, and wallet guardrails.',
    image: '/assets/blog/eip-7702.png',
    date: 'Late 2026',
    source: 'EIPsInsight',
    externalUrl: 'https://eipsinsight.com/blogs/why-eip-7702-delegations-pulled-back-in-late-2026',
    tags: ['eip-7702', 'security', 'wallets'],
    mode: 'dev',
    sections: [
      {
        heading: 'Sweeper contracts & phishing',
        body: 'Because an EIP-7702 delegation (0xef0100) persists until explicitly cleared or replaced, a single phished or compromised authorization signature (highlighted by high-profile late-2026 incidents) could permanently hijack an EOA.',
      },
      {
        heading: 'Strict wallet allowlists & formal edge cases',
        body: 'Wallets responded by locking down arbitrary delegation prompts in favor of audited contract allowlists, blocking risky chain_id: 0 replays, and addressing formal verification edge cases like initEip7702Sender front-running and nonce races.',
      },
    ],
  },
  {
    id: 'erc-8183-ai-agents',
    num: '09',
    title: 'ERC-8183 Wants to Be the Escrow Standard for AI Agents (Not Everyone Agrees)',
    description: 'trustless job-execution, evaluators, and on-chain agentic commerce.',
    image: '/assets/blog/erc-8183.png',
    date: '2026',
    source: 'EIPsInsight',
    externalUrl: 'https://eipsinsight.com/blogs/erc-8183-wants-to-be-the-escrow-standard-for-ai-agents-not-everyone-agrees',
    tags: ['erc-8183', 'ai agents', 'standards'],
    mode: 'dev',
    sections: [
      {
        heading: 'Why AI agents need escrow',
        body: 'When autonomous agents hire other specialized agents, credit cards and API keys break down. ERC-8183 (Agentic Commerce) proposes an on-chain escrow lifecycle with three roles: Client, Provider, and Evaluator.',
      },
      {
        heading: 'The debate',
        body: 'While ERC-8183 pairs with reputation registries (like ERC-8004) for complex multi-step deliverables, critics question evaluator centralization and whether lighter HTTP-native rails like x402 cover most agent payments without heavy escrow state.',
      },
    ],
  },
];

export const WEB3_PHOTOS = [
  {
    src: '/assets/dhanush/eiphub-booth-team-photo.jpg',
    caption: 'EIPHub booth crew · Devcon',
    tag: 'EIPHUB',
  },
  {
    src: '/assets/dhanush/devcon8-group-photo-backdrop.jpg',
    caption: 'Devcon 8 · protocol nerds everywhere',
    tag: 'DEVCON 8',
  },
  {
    src: '/assets/dhanush/devcon8-smiley-mask-cloak.jpg',
    caption: 'anon energy (yes, the cloak was needed)',
    tag: 'IRL LORE',
  },
  {
    src: '/assets/dhanush/devcon8-attendees-headphones.jpg',
    caption: 'ETHQuest playtesters locked in',
    tag: 'ETHQUEST',
  },
  {
    src: '/assets/dhanush/devcon8-selfie-with-speaker-1.jpg',
    caption: 'hallway track > main stage',
    tag: 'COMMUNITY',
  },
  {
    src: '/assets/dhanush/devcon8-group-thumbs-up.jpg',
    caption: 'shipped it, survived it',
    tag: 'SHIPPED',
  },
];

export const RABBIT_HOLES = {
  spotify: {
    handle: '@dhanushlnaik',
    url: 'https://open.spotify.com/',
    tracks: [
      { title: 'White Ferrari', artist: 'Frank Ocean', vibe: '2am' },
      { title: '505', artist: 'Arctic Monkeys', vibe: 'on repeat' },
      { title: 'Let It Happen', artist: 'Tame Impala', vibe: 'locked in' },
      { title: 'Nayaab', artist: 'Seedhe Maut', vibe: 'bars' },
    ],
  },
  letterboxd: {
    handle: '@dhanushlnaik',
    url: 'https://letterboxd.com/',
    favorites: [
      { title: 'Everything Everywhere All at Once', year: '2022', note: 'too many tabs open: the movie' },
      { title: 'Across the Spider-Verse', year: '2023', note: 'frame-rate dopamine' },
      { title: 'Past Lives', year: '2023', note: 'quiet devastation' },
      { title: 'Samurai Champloo', year: '2004', note: 'lo-fi + swordplay' },
    ],
  },
  tabsOpen: [
    'EIP-7702 spec diff',
    'why do 2000s magazines look so good',
    'reth exex clickhouse schema',
    'premiere pro film grain preset',
    'best ramen near me 1am',
    'ClockThatDaily tomorrow’s quiz',
  ],
};
