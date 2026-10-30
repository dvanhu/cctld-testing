import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { HEROES_DATA } from '../data/multiverseData';
import { Search, Volume2, Shield, Zap, Sparkles, Award, Filter } from 'lucide-react';

export default function Showcase({ onAddToast }) {
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [speakingHeroId, setSpeakingHeroId] = useState(null);

  const filteredHeroes = HEROES_DATA.filter(hero => {
    const matchesFilter = filter === 'ALL' || hero.universe.toUpperCase() === filter;
    const matchesSearch = hero.name.toLowerCase().includes(search.toLowerCase()) ||
                          hero.realName.toLowerCase().includes(search.toLowerCase()) ||
                          hero.affiliation.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleSpeakQuote = (hero) => {
    setSpeakingHeroId(hero.id);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(hero.quote);
      utterance.pitch = hero.universe === 'DC' ? 0.8 : 1.1;
      utterance.rate = 1.0;
      utterance.onend = () => setSpeakingHeroId(null);
      utterance.onerror = () => setSpeakingHeroId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setSpeakingHeroId(null), 2000);
    }
    if (onAddToast) {
      onAddToast(`Summoned quote from ${hero.name}: "${hero.quote}"`, 'info');
    }
  };

  return (
    <div id="showcase-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Hall of Heroes & Character Vault 🏛️" category="Multiverse Showcase" />

      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Multiverse Character Vault &amp; Armor Archives</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Hall of Heroes &amp; Character Roster 🏛️
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Inspect superhero combat capabilities, origin canon, power matrices, and iconic dialogues across Marvel Studios and DC Entertainment.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            id="filter-all-btn"
            data-testid="filter-all-btn"
            onClick={() => setFilter('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              filter === 'ALL'
                ? 'bg-slate-100 text-slate-950 shadow-lg scale-105'
                : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            ⚡ ALL HEROES ({HEROES_DATA.length})
          </button>
          <button
            id="filter-marvel-btn"
            data-testid="filter-marvel-btn"
            onClick={() => setFilter('MARVEL')}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              filter === 'MARVEL'
                ? 'bg-[#e62429] text-white shadow-lg shadow-red-600/30 scale-105'
                : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            🔴 MARVEL HEROES
          </button>
          <button
            id="filter-dc-btn"
            data-testid="filter-dc-btn"
            onClick={() => setFilter('DC')}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              filter === 'DC'
                ? 'bg-[#004f9f] text-white shadow-lg shadow-blue-600/30 scale-105'
                : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            🔵 DC HEROES
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-md mx-auto relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        <input
          id="hero-search-input"
          data-testid="hero-search-input"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search heroes by alias, real name, or affiliation..."
          className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Character Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHeroes.map(hero => (
          <div
            key={hero.id}
            id={`hero-card-${hero.id}`}
            data-testid={`hero-card-${hero.id}`}
            className="rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900 to-[#0c1220] border border-slate-800 hover:border-slate-700 shadow-xl p-6 space-y-5 transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl shadow-inner">
                    {hero.avatar}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">{hero.name}</h3>
                    <p className="text-xs text-slate-400 font-semibold">{hero.realName}</p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${
                    hero.universe === 'Marvel'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  }`}
                >
                  {hero.universe}
                </span>
              </div>

              {/* Role & Affiliation */}
              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                <span className="px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 font-medium">
                  {hero.role}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-800/80 text-slate-400 border border-slate-700/60 font-mono text-[10px]">
                  {hero.affiliation}
                </span>
              </div>

              {/* Power Matrix Bars */}
              <div className="mt-5 space-y-2 text-xs">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Power Matrix
                </div>
                <div className="space-y-1.5">
                  <div>
                    <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                      <span>Strength</span>
                      <span className="font-mono text-white">{hero.stats.strength}/100</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-red-500 h-full rounded-full" style={{ width: `${hero.stats.strength}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                      <span>Tech &amp; Intellect</span>
                      <span className="font-mono text-white">{hero.stats.intelligence}/100</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-sky-500 h-full rounded-full" style={{ width: `${hero.stats.intelligence}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                      <span>Combat Durability</span>
                      <span className="font-mono text-white">{hero.stats.durability}/100</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${hero.stats.durability}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Signature Abilities */}
              <div className="mt-4">
                <div className="text-[10px] uppercase font-bold text-slate-400 mb-1.5">Key Abilities:</div>
                <div className="flex flex-wrap gap-1">
                  {hero.abilities.map((ab, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300">
                      {ab}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quote & Audio Trigger */}
            <div className="pt-4 border-t border-slate-800/80">
              <div className="text-xs italic text-slate-300 mb-3 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                &ldquo;{hero.quote}&rdquo;
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-mono">
                  Origin: {hero.origin}
                </span>

                <button
                  id={`play-quote-btn-${hero.id}`}
                  data-testid={`play-quote-btn-${hero.id}`}
                  onClick={() => handleSpeakQuote(hero)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    speakingHeroId === hero.id
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                  }`}
                  title="Summon Voiced Dialogue"
                >
                  <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>{speakingHeroId === hero.id ? 'Speaking...' : 'Voice Quote'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

