import React from 'react';
import { useRouter } from '../context/RouterContext';
import { ShieldCheck, Globe, FileCode, CheckCircle2, Heart, ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenSnippets }) {
  const { navigate, activeLocale } = useRouter();

  const handleNav = (path) => {
    navigate(path);
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#070b15] pt-14 pb-10 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Universe & Showcase */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span>Multiverse Universe</span>
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => handleNav('/')} className="hover:text-white transition cursor-pointer">
                  Portal Overview
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/showcase')} className="hover:text-white transition cursor-pointer">
                  Hall of Heroes &amp; Character Vault
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/starters')} className="hover:text-white transition cursor-pointer">
                  Cinematic Universe &amp; Timeline
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/playground')} className="hover:text-white transition cursor-pointer">
                  Danger Room Battle Arena ⚡
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/pricing')} className="hover:text-white transition cursor-pointer">
                  Hero Membership &amp; Armor Plans
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: QA Testing Labs */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>QA Testing Labs (7)</span>
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => handleNav('/testing/forms')} className="hover:text-emerald-400 transition cursor-pointer">
                  1. Form Validations &amp; Logic
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/testing/tables')} className="hover:text-emerald-400 transition cursor-pointer">
                  2. Dynamic Tables &amp; Multi-Sort
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/testing/dialogs')} className="hover:text-emerald-400 transition cursor-pointer">
                  3. Modals &amp; Delayed Alerts
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/testing/interactions')} className="hover:text-emerald-400 transition cursor-pointer">
                  4. Drag &amp; Drop / File Uploads
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/testing/auth')} className="hover:text-emerald-400 transition cursor-pointer">
                  5. Auth &amp; 2FA Sequence
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/testing/api-sandbox')} className="hover:text-emerald-400 transition cursor-pointer">
                  6. REST API Mock Sandbox
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/testing/cctld-matrix')} className="hover:text-emerald-400 transition cursor-pointer font-bold text-slate-300">
                  7. ccTLD &amp; Hreflang Simulator
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Docs & Engineering */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-sky-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              <span>Docs &amp; Architecture</span>
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => handleNav('/docs')} className="hover:text-white transition cursor-pointer">
                  Hero Academy Manual
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/docs/quickstart')} className="hover:text-white transition cursor-pointer">
                  Quickstart Guide (3-Min)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/docs/architecture')} className="hover:text-white transition cursor-pointer">
                  Edge Delivery &amp; Sub-Proxies
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/docs/cli')} className="hover:text-white transition cursor-pointer">
                  Command Line Tools (CLI)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/docs/configuration')} className="hover:text-white transition cursor-pointer">
                  Config &amp; Environment
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/docs/deployment')} className="hover:text-white transition cursor-pointer">
                  Deploying Anywhere
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/docs/security')} className="hover:text-white transition cursor-pointer">
                  Security &amp; Hardening
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/api-reference')} className="hover:text-white transition cursor-pointer">
                  OpenAPI Reference Schemas
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: SEO, Machine-Readable & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span>SEO &amp; Machine-Readable</span>
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="hover:text-purple-300 transition flex items-center gap-1">
                  <span>robots.txt</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-purple-300 transition flex items-center gap-1">
                  <span>sitemap.xml (29 URLs + Hreflang)</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="/sitemap-hreflang.xml" target="_blank" rel="noopener noreferrer" className="hover:text-purple-300 transition flex items-center gap-1">
                  <span>sitemap-hreflang.xml (Dedicated)</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="hover:text-purple-300 transition flex items-center gap-1 font-bold text-amber-400">
                  <span>llms.txt (AI Manifest)</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="/llm.txt" target="_blank" rel="noopener noreferrer" className="hover:text-purple-300 transition flex items-center gap-1">
                  <span>llm.txt (Alias)</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <button onClick={() => handleNav('/sitemap')} className="hover:text-emerald-400 transition cursor-pointer text-slate-300 font-bold">
                  HTML Visual Sitemap (29 Pages)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/blog')} className="hover:text-white transition cursor-pointer">
                  Engineering Blog (4 Deep Dives)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/changelog')} className="hover:text-white transition cursor-pointer">
                  Changelog (v2.4.0)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/integrations')} className="hover:text-white transition cursor-pointer">
                  Cloud Integrations
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/faq')} className="hover:text-white transition cursor-pointer">
                  FAQ &amp; Help
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-white transition cursor-pointer">
                  About Initiative
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-white transition cursor-pointer">
                  Contact Support
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/privacy')} className="hover:text-white transition cursor-pointer">
                  Privacy Policy (GDPR)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/terms')} className="hover:text-white transition cursor-pointer">
                  Terms of Service &amp; MIT License
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 font-bold text-slate-400">
              <span className="text-blue-400">DC Entertainment</span>
              <span>×</span>
              <span className="text-red-400">Marvel Studios</span>
            </div>
            <span>•</span>
            <span>DocTunes 100% Static Platform</span>
            <span>•</span>
            <span className="font-mono text-emerald-400">29 Static Pages</span>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={onOpenSnippets} className="text-slate-400 hover:text-white transition">
              Automation Locators
            </button>
            <span className="font-mono text-slate-600">All DOM Locators Deterministic</span>
            <div className="flex items-center gap-1 text-slate-400">
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>ccTLD: <strong className="text-slate-300">{activeLocale.domain}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

