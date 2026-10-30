import fs from 'fs';
import path from 'path';

const pages = [
  { path: '', changefreq: 'daily', priority: '1.0' },
  { path: '/showcase', changefreq: 'weekly', priority: '0.9' },
  { path: '/starters', changefreq: 'weekly', priority: '0.9' },
  { path: '/playground', changefreq: 'daily', priority: '0.95' },
  { path: '/docs', changefreq: 'weekly', priority: '0.9' },
  { path: '/docs/quickstart', changefreq: 'weekly', priority: '0.85' },
  { path: '/docs/architecture', changefreq: 'weekly', priority: '0.85' },
  { path: '/docs/cli', changefreq: 'weekly', priority: '0.8' },
  { path: '/docs/configuration', changefreq: 'weekly', priority: '0.8' },
  { path: '/docs/deployment', changefreq: 'weekly', priority: '0.8' },
  { path: '/docs/security', changefreq: 'weekly', priority: '0.8' },
  { path: '/api-reference', changefreq: 'weekly', priority: '0.85' },
  { path: '/pricing', changefreq: 'weekly', priority: '0.85' },
  { path: '/blog', changefreq: 'daily', priority: '0.8' },
  { path: '/changelog', changefreq: 'weekly', priority: '0.75' },
  { path: '/integrations', changefreq: 'weekly', priority: '0.75' },
  { path: '/faq', changefreq: 'weekly', priority: '0.7' },
  { path: '/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy', changefreq: 'monthly', priority: '0.6' },
  { path: '/terms', changefreq: 'monthly', priority: '0.6' },
  { path: '/testing/forms', changefreq: 'weekly', priority: '0.85' },
  { path: '/testing/tables', changefreq: 'weekly', priority: '0.85' },
  { path: '/testing/dialogs', changefreq: 'weekly', priority: '0.85' },
  { path: '/testing/interactions', changefreq: 'weekly', priority: '0.85' },
  { path: '/testing/auth', changefreq: 'weekly', priority: '0.85' },
  { path: '/testing/api-sandbox', changefreq: 'weekly', priority: '0.85' },
  { path: '/testing/cctld-matrix', changefreq: 'daily', priority: '0.9' },
  { path: '/sitemap', changefreq: 'weekly', priority: '0.7' }
];

const locales = [
  { code: 'x-default', prefix: 'https://divanshu.doctunes.io' },
  { code: 'en', prefix: 'https://divanshu.doctunes.io' },
  { code: 'hi', prefix: 'https://hi.divanshu.doctunes.io' },
  { code: 'ja', prefix: 'https://ja.divanshu.doctunes.io' },
  { code: 'pa', prefix: 'https://pa.divanshu.doctunes.io' },
  { code: 'mr', prefix: 'https://mr.divanshu.doctunes.io' },
  { code: 'es', prefix: 'https://es.divanshu.doctunes.io' },
  { code: 'fr', prefix: 'https://fr.divanshu.doctunes.io' },
  { code: 'de', prefix: 'https://de.divanshu.doctunes.io' },
  { code: 'zh', prefix: 'https://zh.divanshu.doctunes.io' },
  { code: 'ar', prefix: 'https://ar.divanshu.doctunes.io' }
];

const dateStr = '2026-10-30T00:00:00.000Z';

// 1. Generate sitemap.xml
let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

for (const p of pages) {
  xml += `  <url>
    <loc>https://divanshu.doctunes.io${p.path}</loc>
    <lastmod>${dateStr}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
`;
  for (const l of locales) {
    xml += `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${l.prefix}${p.path}" />\n`;
  }
  xml += `  </url>\n`;
}
xml += `</urlset>\n`;

fs.writeFileSync('public/sitemap.xml', xml, 'utf8');
if (fs.existsSync('dist')) fs.writeFileSync('dist/sitemap.xml', xml, 'utf8');
console.log('✓ public/sitemap.xml written successfully!');

// 2. Generate dedicated sitemap-hreflang.xml
let hreflangXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;
for (const p of pages) {
  for (const l of locales) {
    hreflangXml += `  <url>
    <loc>${l.prefix}${p.path}</loc>
    <lastmod>${dateStr}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>\n`;
  }
}
hreflangXml += `</urlset>\n`;

fs.writeFileSync('public/sitemap-hreflang.xml', hreflangXml, 'utf8');
if (fs.existsSync('dist')) fs.writeFileSync('dist/sitemap-hreflang.xml', hreflangXml, 'utf8');
console.log('✓ public/sitemap-hreflang.xml written successfully!');

// 3. Generate llms.txt and llm.txt
const llmsContent = `# Marvel × DC Multiverse & QA Testing Documentation Platform
> Next-generation high-performance static documentation, superhero archives, ccTLD sub-proxy testing lab, and 100% deterministic QA automation playground.

## Overview
The Marvel × DC Multiverse Starter Kit and QA Testing Hub provides developer documentation infrastructure with built-in internationalization (hreflangs, ccTLD proxy routing), live code sandboxes, interactive API playgrounds, and dark-mode superhero aesthetics.

- Base URL: https://divanshu.doctunes.io
- Status: Production Ready (Static Export)
- Total Pages: 29 Pre-rendered Static Pages & Testbeds
- Compliance: RFC LLMs.txt, Schema.org WebSite & SoftwareApplication, Google Multi-regional Guidelines

## Core Navigation & Endpoints (29 Pages)

### 1. Multiverse Portals & Showcase
- [Multiverse Hub](https://divanshu.doctunes.io/): Main portal, architecture breakdown, live status metrics, quick actions, and automated health check runner.
- [Hall of Heroes & Character Vault](https://divanshu.doctunes.io/showcase): Superhero roster archives (Iron Man, Batman, Superman, Spider-Man, Doctor Doom, Wonder Woman, etc.) with power matrices and dialogue soundboards.
- [Cinematic Universe & Starters](https://divanshu.doctunes.io/starters): MCU & DCU release timelines, phases, movie budgets, box office gross, and streaming guides.
- [Danger Room Battle Arena & Dialogue Sandbox](https://divanshu.doctunes.io/playground): Interactive superhero duel simulator, Web Audio API soundboard, speech synthesis quote reader, and power matrix comparison.

### 2. Documentation Manual & Architecture
- [Hero Academy & Assembly Manual](https://divanshu.doctunes.io/docs): Developer documentation overview, component architecture, and integration steps.
- [Quickstart Guide](https://divanshu.doctunes.io/docs/quickstart): 100% static documentation setup, local development commands, and starter templates.
- [Static Architecture & Edge Delivery](https://divanshu.doctunes.io/docs/architecture): Zero-server edge caching, proxy routing models, and sub-proxy pipeline.
- [Command Line Tools & CLI](https://divanshu.doctunes.io/docs/cli): CLI commands, automation test runner flags, Playwright/Cypress execution.
- [Configuration & Environment](https://divanshu.doctunes.io/docs/configuration): Configuration schemas, environment variables, and ccTLD proxy maps.
- [Deployment Guide](https://divanshu.doctunes.io/docs/deployment): Cloudflare Pages, Vercel, Netlify, and Docker deployment configurations.
- [Security Architecture & Hardening](https://divanshu.doctunes.io/docs/security): Content Security Policy (CSP), subresource integrity, XSS sanitization, and deterministic test isolation.

### 3. QA Testing Laboratories & Testbeds
- [Form Validations & Logic](https://divanshu.doctunes.io/testing/forms): Multi-step forms, regex email checks, password strength meter, async username availability simulation, and conditional tax/company fields.
- [Dynamic Data Grid & Pager](https://divanshu.doctunes.io/testing/tables): 50+ records with live search, column sorting, status filtering, batch actions, CSV export, inline edit/delete, and simulated 2s network latency.
- [Modals, Alerts & Timers](https://divanshu.doctunes.io/testing/dialogs): Native JS alerts/confirms/prompts, accessible dialogs with focus trapping, nested modals, toast alerts, and 3-second delayed popups for explicit waits.
- [Drag & Drop, Uploads & Canvas](https://divanshu.doctunes.io/testing/interactions): HTML5 Kanban card board with drop zones, drag-and-drop file uploader with progress animation, dual-range price slider, and canvas signature pad.
- [Auth, Sessions & 2FA Flow](https://divanshu.doctunes.io/testing/auth): Simulated login with 3 autofill roles (Admin, User, Locked), 3-attempt lockout security rule, 6-digit auto-advancing 2FA OTP, and JWT token viewer.
- [REST API & Flaky Simulator](https://divanshu.doctunes.io/testing/api-sandbox): HTTP client tester for GET/POST/PUT/DELETE, response status code spoofer, 0-3000ms latency slider, and flaky retry tester.
- [ccTLD & Hreflang Live Route Simulator](https://divanshu.doctunes.io/testing/cctld-matrix): Interactive testbed to simulate global ccTLD visits (.in, .jp, .de, .fr, .co.uk), test HTTP headers, examine hreflang tags, and validate canonical URLs.

### 4. API Reference, Resources & Community
- [DocTunes API & Data Schemas](https://divanshu.doctunes.io/api-reference): Interactive OpenAPI schema reference with live "Try It Out" console for hero endpoints, quotes, and ccTLD matrix.
- [Hero Membership & Armor Plans](https://divanshu.doctunes.io/pricing): Stark Tech Free, Wayne Enterprises Pro, and Multiverse Enterprise SLA pricing tiers.
- [Engineering Blog](https://divanshu.doctunes.io/blog): In-depth technical articles covering International SEO, ccTLD reverse proxies, Playwright automation determinism, and static site caching.
- [Changelog & Version History](https://divanshu.doctunes.io/changelog): Version release notes and features from v2.0.0 through v2.4.0.
- [Cloud Tools & Integrations](https://divanshu.doctunes.io/integrations): CI/CD connectors for GitHub Actions, Cloudflare Pages, Vercel, Docker, Datadog, Slack, and Sentry.
- [Frequently Asked Questions (FAQ)](https://divanshu.doctunes.io/faq): Comprehensive answers to common questions about ccTLD testing, static generation, hreflangs, and API limits.
- [About Multiverse Collaboration](https://divanshu.doctunes.io/about): Mission, technical team, open-source values, and architectural background.
- [Contact & Support](https://divanshu.doctunes.io/contact): Hero Hotline, enterprise SLA inquiry form, and security vulnerability reporting.
- [Privacy Policy & GDPR](https://divanshu.doctunes.io/privacy): Complete telemetry, cookies, GDPR rights, and privacy practices.
- [Terms of Service](https://divanshu.doctunes.io/terms): Licensing terms, Marvel and DC trademark notices, and acceptable use policy.
- [Visual HTML Sitemap](https://divanshu.doctunes.io/sitemap): Visual categorized directory of all 29 routes with live crawl status, canonical links, and hreflang inspect modal.

## Internationalization & ccTLD Sub-Proxies
The platform utilizes automatic edge proxy routing via Next.js / Cloudflare Workers to serve localized content across regional endpoints:
- Default: \`https://divanshu.doctunes.io/\` (x-default / English)
- Hindi: \`https://hi.divanshu.doctunes.io/\` (Indian Subcontinent / .in)
- Japanese: \`https://ja.divanshu.doctunes.io/\` (Japan / .jp)
- Spanish: \`https://es.divanshu.doctunes.io/\` (Spain / Latin America)
- French: \`https://fr.divanshu.doctunes.io/\` (France / .fr)
- German: \`https://de.divanshu.doctunes.io/\` (Germany / .de)
- Punjabi: \`https://pa.divanshu.doctunes.io/\` (Punjab / .in)
- Marathi: \`https://mr.divanshu.doctunes.io/\` (Maharashtra / .in)
- Chinese: \`https://zh.divanshu.doctunes.io/\` (Greater China)
- Arabic: \`https://ar.divanshu.doctunes.io/\` (Middle East / MENA)

## Machine-Readable Resources
- [XML Sitemap](https://divanshu.doctunes.io/sitemap.xml): Full XML sitemap with 29 URLs and Google-compliant xhtml:link hreflang annotations.
- [Hreflang Sitemap](https://divanshu.doctunes.io/sitemap-hreflang.xml): Dedicated language alternate cluster index.
- [Robots.txt](https://divanshu.doctunes.io/robots.txt): Search crawler directives, crawl delays, and sitemap pointers.
- [LLMs Manifest](https://divanshu.doctunes.io/llms.txt): Primary LLMs.txt specification file.
- [LLM Alias](https://divanshu.doctunes.io/llm.txt): Singular alias file matching AI parser conventions.

## Deterministic Automation Test Locators
All interactive elements carry deterministic locators for Playwright, Cypress, and Selenium:
- Brand Logo: \`#brand-logo\`
- Navigation items: \`[data-testid="nav-item-<pageId>"]\`
- Run Suite Button: \`#global-run-suite-btn\` / \`[data-testid="run-test-suite"]\`
- Code Snippets Button: \`#global-view-snippets-btn\` / \`[data-testid="view-code-snippets"]\`
- Language Selector: \`#cctld-locale-selector\`
- Form Inputs: \`#username-input\`, \`#email-input\`, \`#password-input\`
- Table Controls: \`#table-search-input\`, \`#select-all-checkbox\`
`;

fs.writeFileSync('public/llms.txt', llmsContent, 'utf8');
fs.writeFileSync('public/llm.txt', llmsContent, 'utf8');
if (fs.existsSync('dist')) {
  fs.writeFileSync('dist/llms.txt', llmsContent, 'utf8');
  fs.writeFileSync('dist/llm.txt', llmsContent, 'utf8');
}
console.log('✓ public/llms.txt & public/llm.txt written successfully!');
