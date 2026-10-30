import React from 'react';
import { useRouter } from '../context/RouterContext';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function AnnouncementBar() {
  const { navigate } = useRouter();

  return (
    <div className="w-full bg-[#0d1322] border-b border-slate-800 text-[11px] font-bold py-2 px-4 text-center tracking-wider uppercase flex items-center justify-center gap-2 overflow-hidden shadow-sm text-slate-300">
      <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
      <span className="text-amber-400 font-black">OFFICIAL CROSSOVER:</span>
      <span className="truncate">
        STREAM X-MEN &apos;97, THE CAPED CRUSADER &amp; AVENGERS: DOOMSDAY (2026)
      </span>
      <span className="hidden md:inline text-slate-500">•</span>
      <span className="hidden sm:inline text-emerald-400 font-extrabold">
        100% STATIC PRE-RENDERED &amp; QA TESTED (29 PAGES)
      </span>
      <button
        onClick={() => navigate('/playground')}
        className="hidden lg:inline-flex items-center gap-1 text-sky-400 hover:text-white font-black underline ml-2 transition-colors cursor-pointer"
      >
        <span>Enter Battle Arena</span>
        <ArrowRight className="w-3 h-3" />
      </button>
    </div>
  );
}

