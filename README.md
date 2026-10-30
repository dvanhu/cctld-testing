# Marvel × DC Multiverse QA Testing Hub & Documentation Platform
> Modeled after [divanshu.doctunes.io](https://divanshu.doctunes.io) — High-performance 100% static testing and documentation platform with **29 pre-rendered static pages**, full XML sitemaps, Google-compliant hreflangs across 11 regional locales, canonical tags, OpenGraph metadata, RFC `llms.txt`, `robots.txt`, interactive danger room soundboards, and deterministic QA testbeds.

---

## ⚡ Key Highlights

- **29 Pre-rendered Static Pages**: Full-page testbeds covering superheroes, cinematic archives, interactive battle arenas, technical documentation, QA testing laboratories, and legal compliance.
- **Google-Compliant Hreflangs & Canonical Tags**: Pre-configured `<xhtml:link rel="alternate" hreflang="...">` clusters and `<link rel="canonical">` across 11 regional locales (`x-default`, `en`, `hi`, `ja`, `pa`, `mr`, `es`, `fr`, `de`, `zh`, `ar`).
- **Machine-Readable AI & Search Manifests**:
  - `sitemap.xml`: Primary XML sitemap with 29 URLs + inline Google hreflang alternate namespaces.
  - `sitemap-hreflang.xml`: Dedicated complete regional cluster sitemap.
  - `robots.txt`: Search crawler directives pointing to sitemap indexes.
  - `llms.txt` & `llm.txt`: RFC draft standard machine-readable summary for Large Language Models and autonomous AI agents.
- **ccTLD & Sub-Proxy Route Simulator (Lab 7)**: Live tool to simulate and audit regional domain routes (e.g. `hi.divanshu.doctunes.io`, `ja.divanshu.doctunes.io`, `ja.divanshutora.in`), HTTP response headers, and canonical compliance.
- **Danger Room Battle Arena & Dialogue Sandbox**: Superhero duel simulator, Web Audio API soundboard synthesizer (Repulsor, Batarang, Thunder, Speed Force), and Web Speech API quote summoner.
- **100% Deterministic Locators**: Every interactive component carries immutable IDs and `data-testid` attributes for Playwright, Cypress, and Selenium testing.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build 100% static production output and SEO sitemaps
npm run build

# 4. Preview static production build
npm run preview
```

---

## 📑 Complete Directory of 29 Pages & Routes

### 1. Multiverse Universe & Showcase
1. `/` — **Multiverse QA & Documentation Portal**: Hero overview, platform telemetry, featured heroes, and automated health check runner.
2. `/showcase` — **Hall of Heroes & Character Vault 🏛️**: 16 Marvel & DC superheroes with combat matrices, origin canon, and dialogue voice synthesis.
3. `/starters` — **Cinematic Universe & Movie Archives 🎬**: Shared MCU & DCU release timeline, phases, budgets, box office gross, and streaming guides.
4. `/playground` — **Interactive Battle Arena & Dialogue Sandbox ⚡**: 1v1 duel simulator, Web Audio API procedural soundboard, and live quote reader.

### 2. Technical Documentation Manual
5. `/docs` — **Hero Academy & Assembly Manual**: Complete documentation portal overview and architectural pillars.
6. `/docs/quickstart` — **Quickstart Guide (3-Min)**: Setup, local development, and static compilation steps.
7. `/docs/architecture` — **Static Architecture & Edge Delivery Model**: Zero-server edge caching, proxy routing models, and sub-proxy pipelines.
8. `/docs/cli` — **Command Line Tools & Build Automation**: CLI tools, automated test flags, and sitemap generators.
9. `/docs/configuration` — **Configuration & Environment Variables**: `.env` schemas, ccTLD proxy maps, and Vite plugins.
10. `/docs/deployment` — **Deploying Static Documentation Anywhere**: Cloudflare Pages, Vercel, Netlify, and Docker guides.
11. `/docs/security` — **Security Architecture & Hardening Guide**: Strict CSP rules, subresource integrity, and test isolation.
12. `/api-reference` — **DocTunes API & Data Schemas**: Interactive OpenAPI REST console with live "Try It Out" runner.

### 3. QA Testing Laboratories (7 Dedicated Testbeds)
13. `/testing/forms` — **1. Form Validations & Logic**: Multi-step forms, async username validation, password meters, and conditional tax/business fields.
14. `/testing/tables` — **2. Dynamic Data Grid & Pager**: 50+ records with live search, column sorting, batch delete, and 2s network delay simulation.
15. `/testing/dialogs` — **3. Modals, Alerts & Timers**: Native window alerts/confirms, accessible focus traps, nested dialogs, and 3-second delayed popups.
16. `/testing/interactions` — **4. Drag & Drop, Uploads & Canvas**: HTML5 Kanban drag-and-drop, animated file uploader, dual-range sliders, and signature pad.
17. `/testing/auth` — **5. Auth, Sessions & 2FA Flow**: Role-based login, 3-attempt account lockout, auto-advancing 6-digit 2FA sequence, and token inspector.
18. `/testing/api-sandbox` — **6. REST API & Flaky Simulator**: Spoof HTTP status codes (200, 400, 404, 500), adjust artificial delay, and test retry recovery logic.
19. `/testing/cctld-matrix` — **7. ccTLD & Hreflang Live Route Simulator**: Live testing tool to validate hreflangs, simulate ccTLD proxies (`.in`, `.jp`, `.de`, `.fr`), and audit canonicals.

### 4. Plans, Ecosystem & Resources
20. `/pricing` — **Hero Membership & Armor Plans 🛡️**: Stark Tech Free, Wayne Enterprises Pro, and Multiverse Enterprise SLA pricing tiers with multi-currency toggle (USD, EUR, INR).
21. `/blog` — **ToonTunes Engineering Blog! 🎈**: Technical deep dives on International SEO, ccTLD reverse proxies, Playwright determinism, and static caching.
22. `/changelog` — **Changelog & Version History 🎈**: Releases from v2.0.0 through v2.4.0.
23. `/integrations` — **Cloud Tools & Integrations 🎈**: Connectors for GitHub Actions, Cloudflare Pages, Vercel, Docker, Datadog, Slack, and Jira.
24. `/faq` — **Frequently Asked Questions (FAQ)**: 12 searchable questions & answers on ccTLD routing, hreflang tags, and testing determinism.
25. `/about` — **About Multiverse Initiative & DocTunes**: Story, mission statement, and architectural overview.
26. `/contact` — **Hero Hotline & Enterprise Support**: Interactive inquiry dispatch form with validation.
27. `/privacy` — **Privacy Policy & Terms of Use**: GDPR compliance, zero server-side logging, and telemetry policies.
28. `/terms` — **Terms of Service & Licensing**: MIT License terms and Marvel/DC trademark fair use notices.
29. `/sitemap` — **Visual HTML Sitemap & Route Index**: Interactive visual directory of all 29 routes with live crawl status, canonical links, and hreflang inspect modal.

---

## 🌐 Machine-Readable Discoverability Assets

| Resource | Path | Description |
| :--- | :--- | :--- |
| **Primary XML Sitemap** | [`/sitemap.xml`](https://divanshu.doctunes.io/sitemap.xml) | 29 URLs with `<loc>`, `<lastmod>`, `<changefreq>`, `<priority>`, and `<xhtml:link>` hreflangs. |
| **Dedicated Hreflang Sitemap** | [`/sitemap-hreflang.xml`](https://divanshu.doctunes.io/sitemap-hreflang.xml) | Full unrolled regional cluster URLs for external search indexers. |
| **Robots Directives** | [`/robots.txt`](https://divanshu.doctunes.io/robots.txt) | Crawler permissions, crawl delay, and sitemap index pointers. |
| **LLMs Manifest (RFC)** | [`/llms.txt`](https://divanshu.doctunes.io/llms.txt) | Condensed markdown specification for AI agents and LLM crawlers. |
| **LLM Alias** | [`/llm.txt`](https://divanshu.doctunes.io/llm.txt) | RFC alias to prevent 404s on AI tool invocations. |
| **Visual HTML Sitemap** | [`/sitemap`](https://divanshu.doctunes.io/sitemap) | Interactive frontend table with modal hreflang tag inspector. |

---

## 🧪 Deterministic Automation Locators

All interactive elements have immutable locators:

```javascript
// Example Playwright test for ccTLD route inspection
test('should validate ccTLD sub-proxy headers', async ({ page }) => {
  await page.goto('/testing/cctld-matrix');
  await page.fill('#cctld-audit-url-input', 'https://divanshu.doctunes.io/showcase');
  await page.click('#run-cctld-audit-btn');
  await expect(page.locator('#cctld-matrix-page')).toContainText('Hreflang & Canonical Audit Passed');
});
```
