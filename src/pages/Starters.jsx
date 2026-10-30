import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { MOVIES_TIMELINE } from '../data/multiverseData';
import { Film, Calendar, Clapperboard, DollarSign, Users, Sparkles, Tv, CheckCircle2 } from 'lucide-react';

export default function Starters({ onAddToast }) {
  const [filter, setFilter] = useState('ALL');

  const filteredMovies = MOVIES_TIMELINE.filter(movie => {
    if (filter === 'ALL') return true;
    if (filter === 'MARVEL') return movie.studio.includes('Marvel');
    if (filter === 'DC') return movie.studio.includes('DC');
    return true;
  });

  return (
    <div id="starters-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Cinematic Universe & Movie Archives 🎬" category="Multiverse Showcase" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <Film className="w-3.5 h-3.5 text-blue-400" />
          <span>Marvel Studios × DC Entertainment Timeline</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Cinematic Universe &amp; Movie Archives 🎬
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Track release phases, box office budgets, directing teams, and theatrical/streaming distributions across the shared multiverse timeline.
        </p>

        {/* Filter */}
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            onClick={() => setFilter('ALL')}
            className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase transition cursor-pointer ${
              filter === 'ALL'
                ? 'bg-slate-100 text-slate-950 font-black'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            All Releases ({MOVIES_TIMELINE.length})
          </button>
          <button
            onClick={() => setFilter('MARVEL')}
            className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase transition cursor-pointer ${
              filter === 'MARVEL'
                ? 'bg-[#e62429] text-white font-black'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Marvel Cinematic Universe
          </button>
          <button
            onClick={() => setFilter('DC')}
            className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase transition cursor-pointer ${
              filter === 'DC'
                ? 'bg-[#004f9f] text-white font-black'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            DC Studios / Elseworlds
          </button>
        </div>
      </div>

      {/* Timeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMovies.map((movie, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-gradient-to-br from-slate-900 to-[#0c1220] border border-slate-800 p-6 space-y-4 shadow-xl hover:border-slate-700 transition"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {movie.phase}
                </span>
                <h3 className="text-xl font-black text-white mt-2">{movie.title}</h3>
                <div className="text-xs text-slate-400 font-semibold">{movie.studio}</div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1 text-xs font-mono font-bold text-amber-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{movie.year}</span>
                </div>
                <span className="inline-block mt-1 text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {movie.status}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              {movie.plot}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                  <Clapperboard className="w-3 h-3 text-slate-400" />
                  <span>Director</span>
                </span>
                <div className="font-semibold text-slate-300 text-xs">{movie.director}</div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                  <DollarSign className="w-3 h-3 text-emerald-400" />
                  <span>Est. Budget</span>
                </span>
                <div className="font-mono font-bold text-emerald-400 text-xs">{movie.budget}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-1 truncate max-w-xs">
                <Users className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{movie.cast}</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                {movie.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

