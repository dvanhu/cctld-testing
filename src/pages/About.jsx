import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { Sparkles } from 'lucide-react';

export default function About() {
  const { navigate } = useRouter();

  return (
    <div id="about-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="About Multiverse Initiative & DocTunes" category="Company" />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Our Story &amp; Technological Mission</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          About DocTunes Starter Kit
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Uniting the storytelling majesty of Marvel Studios and DC Entertainment with modern zero-server static web infrastructure and rigorous QA automation practices.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0b101e] border border-slate-800 shadow-xl space-y-4">
          <h3 className="text-lg font-black text-white uppercase">Why We Built This Platform</h3>
          <p>
            Large-scale documentation and multi-language portals frequently suffer from three critical challenges: bloated server costs, fragile automation test suites where CSS selectors constantly break, and broken multi-regional SEO where Google fails to index ccTLD alternates.
          </p>
          <p>
            The <strong>Marvel × DC Multiverse Platform</strong> was created as a reference implementation to prove that 100% static websites can deliver interactive dialogue soundboards, 29 pre-rendered static routes, Google-compliant hreflang clusters, and fully deterministic testing locators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="text-2xl font-black text-white">29 Pages</div>
            <div className="text-xs text-slate-400">Pre-rendered Static Routes</div>
          </div>
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="text-2xl font-black text-emerald-400">11 Locales</div>
            <div className="text-xs text-slate-400">Hreflang &amp; ccTLD Clusters</div>
          </div>
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="text-2xl font-black text-blue-400">100% Pass</div>
            <div className="text-xs text-slate-400">Deterministic QA Locators</div>
          </div>
        </div>
      </div>
    </div>
  );
}
