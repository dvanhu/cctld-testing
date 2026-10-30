import React, { useState, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { ALL_ROUTES, HEROES_DATA } from '../data/multiverseData';
import { Search, X, Sparkles, BookOpen, ShieldCheck } from 'lucide-react';

export default function SearchModal({ isOpen, onClose }) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : onClose(false); // toggle
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredRoutes = ALL_ROUTES.filter(r => 
    r.title.toLowerCase().includes(query.toLowerCase()) ||
    r.description.toLowerCase().includes(query.toLowerCase()) ||
    r.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredHeroes = HEROES_DATA.filter(h =>
    h.name.toLowerCase().includes(query.toLowerCase()) ||
    h.realName.toLowerCase().includes(query.toLowerCase()) ||
    h.universe.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-2xl bg-[#0d1424] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 29 pages, documentation, superhero vault, testbeds..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
            ESC
          </span>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Quick Pages */}
          <div>
            <h4 className="text-[11px] font-black tracking-wider uppercase text-slate-400 mb-2">
              Pages &amp; Endpoints ({filteredRoutes.length})
            </h4>
            <div className="space-y-1">
              {filteredRoutes.slice(0, 8).map((route) => (
                <button
                  key={route.path}
                  onClick={() => handleSelect(route.path)}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl text-left hover:bg-slate-800/80 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center text-xs font-bold">
                      {route.category === 'QA Testing Labs' ? (
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      ) : route.category === 'Documentation' ? (
                        <BookOpen className="w-4 h-4 text-blue-400" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-amber-400" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">
                        {route.title}
                      </div>
                      <div className="text-[11px] text-slate-400 line-clamp-1">{route.description}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-300">
                    {route.path}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Superhero Matches */}
          {filteredHeroes.length > 0 && (
            <div>
              <h4 className="text-[11px] font-black tracking-wider uppercase text-slate-400 mb-2">
                Superhero Archives ({filteredHeroes.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredHeroes.map(hero => (
                  <button
                    key={hero.id}
                    onClick={() => handleSelect('/showcase')}
                    className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 flex items-center gap-3 text-left transition cursor-pointer"
                  >
                    <span className="text-xl">{hero.avatar}</span>
                    <div>
                      <div className="text-xs font-bold text-white">{hero.name}</div>
                      <div className="text-[10px] text-slate-400">{hero.universe} • {hero.realName}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredRoutes.length === 0 && filteredHeroes.length === 0 && (
            <div className="text-center py-8 text-slate-500 text-xs">
              No matching pages or heroes found for &quot;{query}&quot;.
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-slate-950 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>Navigate with arrows or click to select</span>
          <span className="font-mono text-slate-500">29 Static Pages Indexed</span>
        </div>
      </div>
    </div>
  );
}
