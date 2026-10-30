import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { CHANGELOG_ITEMS } from '../data/multiverseData';
import { GitCommit, Calendar, CheckCircle2 } from 'lucide-react';

export default function Changelog() {
  return (
    <div id="changelog-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Changelog & Version History 🎈" category="Resources" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <GitCommit className="w-3.5 h-3.5 text-blue-400" />
          <span>Multiverse Platform Release Notes</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Changelog &amp; Version History 🎈
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Stay informed on feature releases, schema upgrades, XML sitemap generators, and new QA testing labs.
        </p>
      </div>

      {/* Timeline of Releases */}
      <div className="max-w-3xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-slate-800">
        {CHANGELOG_ITEMS.map((item, idx) => (
          <div key={idx} className="relative pl-12 space-y-3">
            {/* Timeline Dot */}
            <div className="absolute left-3 top-1 w-5 h-5 rounded-full bg-slate-900 border-2 border-blue-500 flex items-center justify-center -translate-x-1/2">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
            </div>

            <div className="p-6 rounded-2xl bg-[#0b101e] border border-slate-800 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-black text-white font-mono">{item.version}</h3>
                  <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {item.badge}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                {item.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
