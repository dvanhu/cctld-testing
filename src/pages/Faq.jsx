import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { FAQ_ITEMS } from '../data/multiverseData';
import { HelpCircle, ChevronDown, ChevronUp, Search } from 'lucide-react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const [search, setSearch] = useState('');

  const filteredFaqs = FAQ_ITEMS.filter(f =>
    f.q.toLowerCase().includes(search.toLowerCase()) ||
    f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div id="faq-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Frequently Asked Questions (FAQ)" category="Resources" />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
          <span>Knowledge Base &amp; Technical Help</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Common queries regarding ccTLD proxy configurations, Google-compliant hreflang clusters, and Playwright deterministic testing.
        </p>

        {/* Search */}
        <div className="max-w-md mx-auto pt-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions or keywords..."
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {filteredFaqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-[#0b101e] border border-slate-800 overflow-hidden transition"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-850"
              >
                <span className="text-sm font-bold text-white">{item.q}</span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-blue-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3 animate-fadeIn">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

