// Multiverse Data Store & Navigation Registry
// Marvel × DC Multiverse & QA Testing Hub

export const LOCALES = [
  { code: 'x-default', name: 'Global (Default)', flag: '🌐', domain: 'divanshu.doctunes.io', lang: 'English' },
  { code: 'en', name: 'English (US/UK)', flag: '🇺🇸', domain: 'divanshu.doctunes.io', lang: 'English' },
  { code: 'hi', name: 'Hindi (हिंदी)', flag: '🇮🇳', domain: 'hi.divanshu.doctunes.io', lang: 'हिन्दी' },
  { code: 'ja', name: 'Japanese (日本語)', flag: '🇯🇵', domain: 'ja.divanshu.doctunes.io', lang: '日本語' },
  { code: 'pa', name: 'Punjabi (ਪੰਜਾਬੀ)', flag: '🇮🇳', domain: 'pa.divanshu.doctunes.io', lang: 'ਪੰਜਾਬੀ' },
  { code: 'mr', name: 'Marathi (मराठी)', flag: '🇮🇳', domain: 'mr.divanshu.doctunes.io', lang: 'मराठी' },
  { code: 'es', name: 'Spanish (Español)', flag: '🇪🇸', domain: 'es.divanshu.doctunes.io', lang: 'Español' },
  { code: 'fr', name: 'French (Français)', flag: '🇫🇷', domain: 'fr.divanshu.doctunes.io', lang: 'Français' },
  { code: 'de', name: 'German (Deutsch)', flag: '🇩🇪', domain: 'de.divanshu.doctunes.io', lang: 'Deutsch' },
  { code: 'zh', name: 'Chinese (中文)', flag: '🇨🇳', domain: 'zh.divanshu.doctunes.io', lang: '简体中文' },
  { code: 'ar', name: 'Arabic (العربية)', flag: '🇦🇪', domain: 'ar.divanshu.doctunes.io', lang: 'العربية' }
];

export const ALL_ROUTES = [
  {
    path: '/',
    id: 'home',
    title: 'Multiverse QA & Documentation Portal',
    navLabel: 'Home',
    category: 'General',
    description: 'The definitive static starter kit and QA testing playground for Marvel × DC multiverse applications.',
    priority: '1.0',
    changefreq: 'daily',
    badge: 'Hub'
  },
  {
    path: '/showcase',
    id: 'showcase',
    title: 'Hall of Heroes & Character Vault 🏛️',
    navLabel: 'Characters',
    category: 'Showcase',
    description: 'Inspect superhero combat capabilities, origin canon, power matrices, and iconic dialogues across Marvel & DC.',
    priority: '0.9',
    changefreq: 'weekly',
    badge: '16 Heroes'
  },
  {
    path: '/starters',
    id: 'starters',
    title: 'Cinematic Universe & Movie Archives 🎬',
    navLabel: 'Movies & TV',
    category: 'Showcase',
    description: 'Explore the combined Marvel Studios & DC Entertainment release timeline, phases, budgets, and streaming hubs.',
    priority: '0.9',
    changefreq: 'weekly',
    badge: 'Timeline'
  },
  {
    path: '/playground',
    id: 'playground',
    title: 'Interactive Battle Arena & Dialogue Sandbox ⚡',
    navLabel: 'Battle Arena',
    category: 'Interactive',
    description: 'Trigger superhero combat soundboards, summon voiced dialogues, and simulate multilingual translation routing.',
    priority: '0.95',
    changefreq: 'daily',
    badge: 'Interactive'
  },
  {
    path: '/docs',
    id: 'docs',
    title: 'Hero Academy & Assembly Manual',
    navLabel: 'Documentation',
    category: 'Documentation',
    description: 'Complete architecture setup guide, middleware configuration, and static site generation protocols.',
    priority: '0.9',
    changefreq: 'weekly',
    badge: 'Guide'
  },
  {
    path: '/docs/quickstart',
    id: 'docs-quickstart',
    title: 'Quickstart: 100% Static Documentation Setup',
    navLabel: 'Quickstart',
    category: 'Documentation',
    description: 'Get up and running with the static documentation starter kit in under 3 minutes.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: '3 min'
  },
  {
    path: '/docs/architecture',
    id: 'docs-architecture',
    title: 'Static Architecture & Edge Delivery Model',
    navLabel: 'Architecture',
    category: 'Documentation',
    description: 'Zero-server edge caching, proxy routing models, and automated multi-language sub-proxy pipelines.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: 'Edge'
  },
  {
    path: '/docs/cli',
    id: 'docs-cli',
    title: 'Command Line Tools & Build Automation',
    navLabel: 'CLI Tools',
    category: 'Documentation',
    description: 'Automate static site builds, run headless browser test suites, and generate sitemaps from the command line.',
    priority: '0.8',
    changefreq: 'weekly',
    badge: 'Terminal'
  },
  {
    path: '/docs/configuration',
    id: 'docs-configuration',
    title: 'Configuration & Environment Variables',
    navLabel: 'Configuration',
    category: 'Documentation',
    description: 'Full reference of environment variables, ccTLD routing maps, and Vite plugins.',
    priority: '0.8',
    changefreq: 'weekly',
    badge: 'Config'
  },
  {
    path: '/docs/deployment',
    id: 'docs-deployment',
    title: 'Deploying Static Documentation Anywhere',
    navLabel: 'Deployment',
    category: 'Documentation',
    description: 'Step-by-step guides for deploying to Cloudflare Pages, Vercel, Netlify, and Docker.',
    priority: '0.8',
    changefreq: 'weekly',
    badge: 'Cloud'
  },
  {
    path: '/docs/security',
    id: 'docs-security',
    title: 'Security Architecture & Hardening Guide',
    navLabel: 'Security',
    category: 'Documentation',
    description: 'Content Security Policy (CSP), subresource integrity, XSS sanitization, and deterministic test isolation.',
    priority: '0.8',
    changefreq: 'weekly',
    badge: 'Hardening'
  },
  {
    path: '/api-reference',
    id: 'api-reference',
    title: 'DocTunes API & Data Schemas',
    navLabel: 'API Reference',
    category: 'Documentation',
    description: 'Interactive OpenAPI REST endpoints for hero quotes, ccTLD routing matrices, and sitemap manifests.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: 'REST API'
  },
  {
    path: '/pricing',
    id: 'pricing',
    title: 'Hero Membership & Armor Plans 🛡️',
    navLabel: 'Pricing',
    category: 'General',
    description: 'Choose your tier: Stark Tech Free, Wayne Enterprises Pro, or Multiverse Enterprise SLA.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: 'Tiers'
  },
  {
    path: '/blog',
    id: 'blog',
    title: 'Multiverse Engineering & QA Blog 🎈',
    navLabel: 'Blog',
    category: 'Resources',
    description: 'Deep dives on international SEO, edge proxy architecture, Playwright determinism, and static performance.',
    priority: '0.8',
    changefreq: 'daily',
    badge: 'Articles'
  },
  {
    path: '/changelog',
    id: 'changelog',
    title: 'Changelog & Version History 🎈',
    navLabel: 'Changelog',
    category: 'Resources',
    description: 'Track version releases, schema improvements, bug fixes, and new testing suites.',
    priority: '0.75',
    changefreq: 'weekly',
    badge: 'v2.4.0'
  },
  {
    path: '/integrations',
    id: 'integrations',
    title: 'Cloud Tools & Integrations 🎈',
    navLabel: 'Integrations',
    category: 'Resources',
    description: 'Connect with GitHub Actions, Cloudflare Pages, Vercel, Docker, Datadog, Slack, and Jira.',
    priority: '0.75',
    changefreq: 'weekly',
    badge: '7 Tools'
  },
  {
    path: '/faq',
    id: 'faq',
    title: 'Frequently Asked Questions (FAQ)',
    navLabel: 'FAQ',
    category: 'Resources',
    description: 'Got questions about ccTLDs, hreflang tags, static prerendering, or test automation? Find quick answers here.',
    priority: '0.7',
    changefreq: 'weekly',
    badge: '12 Q&A'
  },
  {
    path: '/about',
    id: 'about',
    title: 'About Multiverse Initiative & DocTunes',
    navLabel: 'About',
    category: 'Company',
    description: 'Learn about the mission to create the ultimate zero-server static testing and documentation framework.',
    priority: '0.7',
    changefreq: 'monthly',
    badge: 'Mission'
  },
  {
    path: '/contact',
    id: 'contact',
    title: 'Contact Hero Hotline & Enterprise Support',
    navLabel: 'Contact',
    category: 'Company',
    description: 'Connect with our engineering team for enterprise inquiries, security disclosures, and bug reports.',
    priority: '0.7',
    changefreq: 'monthly',
    badge: 'Support'
  },
  {
    path: '/privacy',
    id: 'privacy',
    title: 'Privacy Policy & Terms of Use',
    navLabel: 'Privacy',
    category: 'Legal',
    description: 'Our commitment to privacy, data protection, GDPR compliance, and telemetry transparency.',
    priority: '0.6',
    changefreq: 'monthly',
    badge: 'GDPR'
  },
  {
    path: '/terms',
    id: 'terms',
    title: 'Terms of Service & Licensing',
    navLabel: 'Terms',
    category: 'Legal',
    description: 'Open source MIT license guidelines, Multiverse trademarks, and acceptable use terms.',
    priority: '0.6',
    changefreq: 'monthly',
    badge: 'MIT'
  },
  {
    path: '/testing/forms',
    id: 'forms',
    title: '1. Form Validations & Logic',
    navLabel: 'Forms Lab',
    category: 'QA Testing Labs',
    description: 'Multi-step forms, async username validation, password meters, and conditional tax/business fields.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: 'Lab 1'
  },
  {
    path: '/testing/tables',
    id: 'tables',
    title: '2. Dynamic Data Grid & Pager',
    navLabel: 'Tables Lab',
    category: 'QA Testing Labs',
    description: '50+ records with multi-sort, search query, batch delete, CSV download, and latency injection.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: 'Lab 2'
  },
  {
    path: '/testing/dialogs',
    id: 'dialogs',
    title: '3. Modals, Alerts & Timers',
    navLabel: 'Dialogs Lab',
    category: 'QA Testing Labs',
    description: 'Native window alerts/confirms, accessible focus traps, nested dialogs, and 3-second explicit wait popups.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: 'Lab 3'
  },
  {
    path: '/testing/interactions',
    id: 'interactions',
    title: '4. Drag & Drop, Uploads & Canvas',
    navLabel: 'Interactions Lab',
    category: 'QA Testing Labs',
    description: 'HTML5 Kanban drag-and-drop, animated file uploader, dual-range sliders, and signature pad.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: 'Lab 4'
  },
  {
    path: '/testing/auth',
    id: 'auth',
    title: '5. Auth, Sessions & 2FA Flow',
    navLabel: 'Auth Lab',
    category: 'QA Testing Labs',
    description: 'Role-based login, 3-attempt account lockout, auto-advancing 6-digit 2FA sequence, and token inspector.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: 'Lab 5'
  },
  {
    path: '/testing/api-sandbox',
    id: 'api',
    title: '6. REST API & Flaky Simulator',
    navLabel: 'API Lab',
    category: 'QA Testing Labs',
    description: 'Spoof HTTP status codes (200, 400, 404, 500), adjust artificial delay, and test retry recovery logic.',
    priority: '0.85',
    changefreq: 'weekly',
    badge: 'Lab 6'
  },
  {
    path: '/testing/cctld-matrix',
    id: 'cctld-matrix',
    title: '7. ccTLD & Hreflang Live Route Simulator',
    navLabel: 'ccTLD Lab',
    category: 'QA Testing Labs',
    description: 'Live testing tool to validate hreflangs, simulate ccTLD proxies (.in, .jp, .de, .fr), and audit canonicals.',
    priority: '0.9',
    changefreq: 'daily',
    badge: 'Lab 7'
  },
  {
    path: '/sitemap',
    id: 'sitemap-view',
    title: 'Visual HTML Sitemap & Route Index',
    navLabel: 'Sitemap',
    category: 'Resources',
    description: 'Interactive catalog of all 29 pre-rendered static routes with canonical links and hreflang inspect modal.',
    priority: '0.7',
    changefreq: 'weekly',
    badge: '29 URLs'
  }
];

export const HEROES_DATA = [
  {
    id: 'iron-man',
    name: 'Iron Man',
    realName: 'Tony Stark',
    universe: 'Marvel',
    role: 'Avenger & Tech Genius',
    color: 'from-amber-500 to-red-600',
    borderColor: 'border-red-500',
    avatar: '🤖',
    quote: 'I am Iron Man. Sometimes you gotta run before you can walk.',
    origin: 'Tales of Suspense #39 (1963)',
    stats: { strength: 85, speed: 88, intelligence: 100, durability: 85, tech: 100 },
    affiliation: 'Stark Industries / Avengers',
    abilities: ['Nanotech Armor Mk 85', 'Arc Reactor Energy', 'Repulsor Beams', 'Friday AI'],
    audioFrequency: 880
  },
  {
    id: 'batman',
    name: 'Batman',
    realName: 'Bruce Wayne',
    universe: 'DC',
    role: 'Justice League & Dark Knight',
    color: 'from-slate-700 to-zinc-900',
    borderColor: 'border-blue-600',
    avatar: '🦇',
    quote: "I am vengeance. I am the night. I am Batman!",
    origin: 'Detective Comics #27 (1939)',
    stats: { strength: 75, speed: 70, intelligence: 98, durability: 80, tech: 95 },
    affiliation: 'Wayne Enterprises / Justice League',
    abilities: ['Master Tactician', 'Batarang Arsenal', 'Batmobile Integration', 'Shadow Stealth'],
    audioFrequency: 220
  },
  {
    id: 'superman',
    name: 'Superman',
    realName: 'Clark Kent / Kal-El',
    universe: 'DC',
    role: 'Man of Steel & Hope',
    color: 'from-blue-600 to-red-600',
    borderColor: 'border-blue-500',
    avatar: '🦸‍♂️',
    quote: 'There is a superhero in all of us, we just need the courage to put on the cape.',
    origin: 'Action Comics #1 (1938)',
    stats: { strength: 100, speed: 98, intelligence: 85, durability: 100, tech: 70 },
    affiliation: 'Daily Planet / Justice League',
    abilities: ['Solar Radiation Absorption', 'Heat Vision', 'Super Flight', 'Invulnerability'],
    audioFrequency: 440
  },
  {
    id: 'spider-man',
    name: 'Spider-Man',
    realName: 'Peter Parker',
    universe: 'Marvel',
    role: 'Friendly Neighborhood Hero',
    color: 'from-red-500 to-blue-600',
    borderColor: 'border-red-500',
    avatar: '🕷️',
    quote: 'With great power comes great responsibility.',
    origin: 'Amazing Fantasy #15 (1962)',
    stats: { strength: 80, speed: 90, intelligence: 92, durability: 75, tech: 80 },
    affiliation: 'Avengers / Daily Bugle',
    abilities: ['Spider-Sense', 'Web-Shooters', 'Wall Crawling', 'Acrobatic Reflexes'],
    audioFrequency: 660
  },
  {
    id: 'wonder-woman',
    name: 'Wonder Woman',
    realName: 'Diana Prince',
    universe: 'DC',
    role: 'Amazonian Champion',
    color: 'from-amber-600 to-rose-600',
    borderColor: 'border-amber-500',
    avatar: '⚔️',
    quote: 'Only love can truly save the world. So I stay, I fight, and I give.',
    origin: 'All Star Comics #8 (1941)',
    stats: { strength: 95, speed: 85, intelligence: 88, durability: 95, tech: 60 },
    affiliation: 'Themyscira / Justice League',
    abilities: ['Lasso of Truth', 'Bracelets of Submission', 'Divine Combat', 'Flight'],
    audioFrequency: 550
  },
  {
    id: 'doctor-doom',
    name: 'Doctor Doom',
    realName: 'Victor Von Doom',
    universe: 'Marvel',
    role: 'Monarch of Latveria',
    color: 'from-emerald-700 to-slate-800',
    borderColor: 'border-emerald-500',
    avatar: '👑',
    quote: 'Doom does not beg. Doom commands! All will kneel before Doom.',
    origin: 'The Fantastic Four #5 (1962)',
    stats: { strength: 82, speed: 70, intelligence: 100, durability: 90, tech: 98 },
    affiliation: 'Latveria / Masters of Evil',
    abilities: ['Sorcery & Tech Synthesis', 'Doombot Armies', 'Forcefields', 'Time Travel'],
    audioFrequency: 150
  },
  {
    id: 'thor',
    name: 'Thor Odinson',
    realName: 'Thor',
    universe: 'Marvel',
    role: 'God of Thunder',
    color: 'from-sky-500 to-blue-700',
    borderColor: 'border-sky-500',
    avatar: '⚡',
    quote: 'Whosoever holds this hammer, if he be worthy, shall possess the power of Thor.',
    origin: 'Journey into Mystery #83 (1962)',
    stats: { strength: 98, speed: 85, intelligence: 78, durability: 98, tech: 50 },
    affiliation: 'Asgard / Avengers',
    abilities: ['Mjolnir & Stormbreaker', 'Lightning Summoning', 'Godly Longevity', 'Dimensional Travel'],
    audioFrequency: 300
  },
  {
    id: 'flash',
    name: 'The Flash',
    realName: 'Barry Allen',
    universe: 'DC',
    role: 'Scarlet Speedster',
    color: 'from-red-600 to-amber-500',
    borderColor: 'border-amber-400',
    avatar: '🏃‍♂️',
    quote: 'Life is locomotion. If you are not moving, you are not living.',
    origin: 'Showcase #4 (1956)',
    stats: { strength: 70, speed: 100, intelligence: 90, durability: 75, tech: 85 },
    affiliation: 'Central City PD / Justice League',
    abilities: ['Speed Force Conduit', 'Phasing Through Matter', 'Time Dilation', 'Lightning Throw'],
    audioFrequency: 1200
  },
  {
    id: 'wolverine',
    name: 'Wolverine',
    realName: 'Logan / James Howlett',
    universe: 'Marvel',
    role: 'Mutant Berserker',
    color: 'from-amber-500 to-yellow-600',
    borderColor: 'border-yellow-500',
    avatar: '🐺',
    quote: "I'm the best there is at what I do, but what I do best isn't very nice.",
    origin: 'The Incredible Hulk #180 (1974)',
    stats: { strength: 80, speed: 78, intelligence: 75, durability: 98, tech: 50 },
    affiliation: 'X-Men / Weapon X',
    abilities: ['Adamantium Skeleton', 'Retractable Claws', 'Regenerative Healing', 'Feral Senses'],
    audioFrequency: 280
  },
  {
    id: 'green-lantern',
    name: 'Green Lantern',
    realName: 'Hal Jordan',
    universe: 'DC',
    role: 'Emerald Knight',
    color: 'from-emerald-500 to-green-700',
    borderColor: 'border-emerald-400',
    avatar: '💍',
    quote: 'In brightest day, in blackest night, no evil shall escape my sight!',
    origin: 'Showcase #22 (1959)',
    stats: { strength: 85, speed: 92, intelligence: 82, durability: 88, tech: 90 },
    affiliation: 'Green Lantern Corps / Justice League',
    abilities: ['Power Ring Constructs', 'Energy Projection', 'Wormhole Flight', 'Willpower Conduit'],
    audioFrequency: 520
  },
  {
    id: 'captain-america',
    name: 'Captain America',
    realName: 'Steve Rogers',
    universe: 'Marvel',
    role: 'The First Avenger',
    color: 'from-blue-600 to-red-500',
    borderColor: 'border-blue-400',
    avatar: '🛡️',
    quote: 'I can do this all day. Assemble!',
    origin: 'Captain America Comics #1 (1941)',
    stats: { strength: 78, speed: 75, intelligence: 88, durability: 82, tech: 70 },
    affiliation: 'Avengers / US Army',
    abilities: ['Vibranium Shield', 'Super Soldier Serum', 'Tactical Mastery', 'Indomitable Will'],
    audioFrequency: 350
  },
  {
    id: 'black-panther',
    name: 'Black Panther',
    realName: "T'Challa",
    universe: 'Marvel',
    role: 'King of Wakanda',
    color: 'from-purple-900 to-slate-900',
    borderColor: 'border-purple-500',
    avatar: '🐾',
    quote: 'Wakanda Forever! In times of crisis, the wise build bridges, while the foolish build barriers.',
    origin: 'Fantastic Four #52 (1966)',
    stats: { strength: 82, speed: 85, intelligence: 95, durability: 90, tech: 98 },
    affiliation: 'Wakanda / Avengers',
    abilities: ['Vibranium Weave Suit', 'Heart-Shaped Herb', 'Kinetic Redistribution', 'Scientific Genius'],
    audioFrequency: 410
  }
];

export const MOVIES_TIMELINE = [
  {
    title: 'Avengers: Doomsday',
    year: '2026',
    studio: 'Marvel Studios',
    phase: 'Phase 6',
    director: 'Russo Brothers',
    status: 'In Production',
    budget: '$350M',
    tag: 'Multiverse Crossover',
    cast: 'Robert Downey Jr. (Doctor Doom), Pedro Pascal, Benedict Cumberbatch',
    plot: 'Earth’s mightiest heroes collide with the cosmic ambitions of Doctor Doom across converging realities.'
  },
  {
    title: 'Batman: Caped Crusader',
    year: '2024 - 2026',
    studio: 'DC Entertainment / Prime Video',
    phase: 'DC Elseworlds',
    director: 'Bruce Timm, Matt Reeves, J.J. Abrams',
    status: 'Streaming Now',
    budget: '$45M (Series)',
    tag: 'Noir Animation',
    cast: 'Hamish Linklater, Christina Ricci, Jamie Chung',
    plot: 'A stylish 1940s noir reimagining of the Dark Knight cleaning up the corrupted streets of Gotham.'
  },
  {
    title: 'Superman (Legacy)',
    year: '2025',
    studio: 'DC Studios',
    phase: 'Chapter 1: Gods and Monsters',
    director: 'James Gunn',
    status: 'Post-Production',
    budget: '$200M',
    tag: 'DCU Genesis',
    cast: 'David Corenswet, Rachel Brosnahan, Nicholas Hoult',
    plot: 'Clark Kent reconciles his Kryptonian heritage with his human upbringing in a world hungry for genuine hope.'
  },
  {
    title: 'Daredevil: Born Again',
    year: '2025',
    studio: 'Marvel Studios / Disney+',
    phase: 'Phase 5',
    director: 'Justin Benson & Aaron Moorhead',
    status: 'Post-Production',
    budget: '$150M',
    tag: 'Street-Level Gritty',
    cast: 'Charlie Cox, Vincent D’Onofrio, Jon Bernthal',
    plot: 'Matt Murdock and Wilson Fisk attempt to serve New York City through law and politics while dark underworld forces brew.'
  },
  {
    title: 'Avengers: Secret Wars',
    year: '2027',
    studio: 'Marvel Studios',
    phase: 'Phase 6 Climax',
    director: 'Russo Brothers',
    status: 'Development',
    budget: '$400M',
    tag: 'Grand Finale',
    cast: 'Full Multiverse Ensemble',
    plot: 'Battleworld becomes the battleground as shattered timelines collapse into the ultimate confrontation.'
  },
  {
    title: 'The Batman Part II',
    year: '2026',
    studio: 'DC Entertainment / Warner Bros.',
    phase: 'Elseworlds',
    director: 'Matt Reeves',
    status: 'Pre-Production',
    budget: '$180M',
    tag: 'Gothic Detective',
    cast: 'Robert Pattinson, Andy Serkis, Colin Farrell',
    plot: 'The continuation of the detective saga through the flooded criminal underworld of Gotham City.'
  }
];

export const BLOG_POSTS = [
  {
    slug: 'cctld-subproxy-architecture',
    title: 'Architecting ccTLD Sub-Proxies with Zero-Server Edge Routing',
    excerpt: 'How to serve localized domain routes (.in, .jp, .de) using Cloudflare Workers and reverse proxy middleware without duplicating origin infrastructure.',
    author: 'Divanshu & Marvel/DC Architecture Team',
    date: 'October 28, 2026',
    readTime: '6 min read',
    tags: ['ccTLD', 'Edge Routing', 'Cloudflare', 'Next.js']
  },
  {
    slug: 'hreflang-sitemap-automation',
    title: 'Automating Google-Compliant Hreflang Clusters in XML Sitemaps',
    excerpt: 'Avoid common international SEO pitfalls: bi-directional confirmation links, x-default fallbacks, and XML namespace validation.',
    author: 'SEO Core Team',
    date: 'October 24, 2026',
    readTime: '8 min read',
    tags: ['Hreflangs', 'Sitemaps', 'SEO', 'Automation']
  },
  {
    slug: 'playwright-deterministic-locators',
    title: 'Building 100% Deterministic Testing Locators in Large-Scale Apps',
    excerpt: 'Why XPath and CSS cascades lead to brittle test suites, and how deterministic data-testid hierarchies guarantee zero flaky tests.',
    author: 'QA Lead',
    date: 'October 19, 2026',
    readTime: '5 min read',
    tags: ['Playwright', 'Cypress', 'QA Testing', 'Determinism']
  },
  {
    slug: 'llmstxt-rfc-implementation',
    title: 'Implementing llms.txt: The Machine-Readable Standard for AI Agents',
    excerpt: 'A comprehensive walkthrough of the llms.txt draft specification for autonomous AI agent indexing and context reduction.',
    author: 'DevOps & AI Team',
    date: 'October 12, 2026',
    readTime: '4 min read',
    tags: ['AI Agents', 'llms.txt', 'Documentation', 'Standards']
  }
];

export const CHANGELOG_ITEMS = [
  {
    version: 'v2.4.0',
    date: 'October 30, 2026',
    badge: 'Latest Release',
    highlights: [
      'Expanded pre-rendered static testing routes to 29+ full-page testbeds.',
      'Added ccTLD & Hreflang Live Route Simulator test laboratory.',
      'Implemented full RFC llms.txt & llm.txt discovery manifests.',
      'Added Google-compliant xhtml:link hreflangs across XML sitemaps.',
      'Integrated Web Audio API soundboards and danger room battle arena.'
    ]
  },
  {
    version: 'v2.3.0',
    date: 'September 21, 2026',
    badge: 'Core Update',
    highlights: [
      'Introduced Marvel × DC Multiverse starter kit design tokens.',
      'Added 7 deterministic QA testing suites (Forms, Tables, Dialogs, Interactions, Auth, API, ccTLD).',
      'Enabled client-side live language switcher for 11 regional locales.',
      'Created automated health check suite runner with canvas-confetti trigger.'
    ]
  },
  {
    version: 'v2.2.0',
    date: 'August 14, 2026',
    badge: 'Enhancement',
    highlights: [
      'Added REST API Mock Sandbox with artificial latency slider (0-3000ms).',
      'Introduced 3-attempt account lockout rule and 6-digit auto-advancing 2FA sequence.',
      'Optimized Tailwind CSS v4 styling and JetBrains Mono code typography.'
    ]
  },
  {
    version: 'v2.0.0',
    date: 'July 01, 2026',
    badge: 'Major Milestone',
    highlights: [
      'Initial release of DocTunes static documentation framework.',
      'Zero-server static export compatibility for Cloudflare Pages and Vercel.',
      'Playwright and Cypress automation test fixture library.'
    ]
  }
];

export const FAQ_ITEMS = [
  {
    q: 'How does ccTLD and subdomain edge proxy routing work?',
    a: 'When an edge proxy (such as Cloudflare Workers or Next.js middleware) receives a request at a ccTLD like https://hi.divanshu.doctunes.io or ja.divanshutora.in, it inspects the Host header and injects language headers (Accept-Language / x-lang) into the request before serving the static HTML with pre-configured hreflang tags.'
  },
  {
    q: 'Why are both sitemap.xml and sitemap-hreflang.xml provided?',
    a: 'sitemap.xml contains all 29 canonical endpoints with embedded <xhtml:link> hreflang alternate elements per Google Multi-regional Webmaster guidelines. sitemap-hreflang.xml provides an explicit direct URL index for third-party indexers that do not parse inline XML namespaces.'
  },
  {
    q: 'What is the purpose of llms.txt and llm.txt?',
    a: 'llms.txt is an emerging machine-readable standard (similar to robots.txt) that provides Large Language Models and AI web crawlers with a structured, condensed markdown summary of site endpoints, schemas, and locators, saving token bandwidth and preventing hallucinations.'
  },
  {
    q: 'Are all 29 pages pre-rendered statically?',
    a: 'Yes! The entire application is built using Vite and modern React with 100% zero-server static HTML export capabilities, making it deployable on Cloudflare Pages, Vercel, Netlify, or standard Nginx/Apache servers.'
  },
  {
    q: 'How are DOM locators verified for QA test determinism?',
    a: 'Every interactive element—including buttons, inputs, tabs, modal close triggers, and table headers—is tagged with deterministic IDs (e.g., #username-input, #submit-form-btn) and data-testid attributes (e.g., data-testid="run-test-suite"), ensuring tests never break due to CSS restructuring.'
  },
  {
    q: 'Can I test foreign currency and multi-currency billing?',
    a: 'Yes, visit the Pricing page (/pricing) to toggle between USD ($), EUR (€), and INR (₹), or simulate localized regional pricing via the ccTLD testing lab.'
  }
];

