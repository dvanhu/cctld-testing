import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { FileText } from 'lucide-react';

export default function Terms() {
  return (
    <div id="terms-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Terms of Service & Licensing" category="Legal" />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <FileText className="w-3.5 h-3.5 text-blue-400" />
          <span>Open Source Licensing &amp; Fair Use</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Terms of Service &amp; Licensing
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Open-source developer platform terms, trademark disclaimers, and MIT license distribution.
        </p>
      </div>

      <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#0b101e] border border-slate-800 shadow-xl space-y-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <h3 className="text-base font-black text-white">1. Open Source MIT License</h3>
        <p>
          The underlying React components, Playwright test fixtures, and static build scripts are open source under the MIT License. You are free to modify, fork, and deploy these testing suites for commercial and personal projects.
        </p>

        <h3 className="text-base font-black text-white">2. Trademarks &amp; Fair Use Notice</h3>
        <p>
          Marvel, Avengers, Iron Man, Spider-Man, Thor, and Doctor Doom are registered trademarks of Marvel Studios &amp; The Walt Disney Company. DC, Batman, Superman, Justice League, and The Flash are registered trademarks of DC Entertainment &amp; Warner Bros. Discovery. This starter kit is a non-commercial educational showcase demonstrating multi-language testing infrastructure.
        </p>
      </div>
    </div>
  );
}
