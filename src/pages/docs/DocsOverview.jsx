import React from 'react';
import DocsLayout from '../../components/DocsLayout';
import { useRouter } from '../../context/RouterContext';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Globe, Cpu } from 'lucide-react';

export default function DocsOverview() {
  const { navigate } = useRouter();

  return (
    <DocsLayout currentDocPath="/docs" title="Hero Academy & Assembly Manual">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Multiverse Assembly Manual</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Hero Academy &amp; Assembly Manual
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Welcome to the official developer documentation kit for the Marvel × DC Multiverse static platform. Designed for high performance, zero server overhead, automated ccTLD sub-proxies, and deterministic QA test automation.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div 
            onClick={() => navigate('/docs/quickstart')}
            className="p-5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <Cpu className="w-6 h-6 text-blue-400" />
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
              Quickstart (3-Minutes)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Clone, run local development server, execute Playwright suites, and build for static export.
            </p>
          </div>

          <div 
            onClick={() => navigate('/docs/architecture')}
            className="p-5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <Globe className="w-6 h-6 text-emerald-400" />
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
              Edge Architecture &amp; ccTLD Proxies
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Zero-server architecture routing across regional domains (.in, .jp, .de, .fr) with dynamic hreflangs.
            </p>
          </div>

          <div 
            onClick={() => navigate('/docs/cli')}
            className="p-5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <Zap className="w-6 h-6 text-amber-400" />
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
              CLI Tools &amp; Build Automation
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Explore command-line utilities, sitemap generators, and headless test runner options.
            </p>
          </div>

          <div 
            onClick={() => navigate('/docs/security')}
            className="p-5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <ShieldCheck className="w-6 h-6 text-purple-400" />
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors">
              Security Architecture
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Strict CSP headers, subresource integrity verification, and safe cross-origin sandbox isolation.
            </p>
          </div>
        </div>

        {/* Core Principles */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-black uppercase text-white">Three Core Architectural Pillars</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold">1. 100% Deterministic Locators:</span>
              <span>Every DOM interactive component has an immutable ID and data-testid attribute for Playwright/Cypress automation.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-400 font-bold">2. Google-Compliant Hreflangs:</span>
              <span>XML sitemaps, canonical tags, and HTML headers are synchronized for 11 regional locales and sub-proxies.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400 font-bold">3. Zero Server Overhead:</span>
              <span>Pre-rendered static HTML and assets can be distributed to global CDNs with sub-50ms TTFB.</span>
            </li>
          </ul>
        </div>
      </div>
    </DocsLayout>
  );
}

