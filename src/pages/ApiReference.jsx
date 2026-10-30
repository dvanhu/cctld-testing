import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { HEROES_DATA, LOCALES, ALL_ROUTES } from '../data/multiverseData';
import { Code2, Play, Terminal, Check, Copy } from 'lucide-react';

export default function ApiReference({ onAddToast }) {
  const [selectedEndpoint, setSelectedEndpoint] = useState('/api/v1/heroes');
  const [responseJson, setResponseJson] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const endpoints = [
    {
      method: 'GET',
      path: '/api/v1/heroes',
      desc: 'Retrieves complete list of Marvel & DC superheroes with combat matrices.',
      data: HEROES_DATA.map(h => ({ id: h.id, name: h.name, universe: h.universe, realName: h.realName, stats: h.stats }))
    },
    {
      method: 'GET',
      path: '/api/v1/quotes/random',
      desc: 'Summons a randomized dialogue quote with Web Audio frequency pitch.',
      data: {
        hero: HEROES_DATA[0].name,
        quote: HEROES_DATA[0].quote,
        universe: HEROES_DATA[0].universe,
        audioFrequency: HEROES_DATA[0].audioFrequency,
        timestamp: new Date().toISOString()
      }
    },
    {
      method: 'GET',
      path: '/api/v1/cctld-matrix',
      desc: 'Returns all 11 registered ccTLD and sub-proxy localized domain mappings.',
      data: LOCALES
    },
    {
      method: 'GET',
      path: '/api/v1/sitemap-manifest',
      desc: 'Machine-readable inventory of all 29 pre-rendered static testing pages.',
      data: ALL_ROUTES.map(r => ({ path: r.path, title: r.title, priority: r.priority, changefreq: r.changefreq }))
    }
  ];

  const handleExecute = () => {
    setIsLoading(true);
    setTimeout(() => {
      const ep = endpoints.find(e => e.path === selectedEndpoint) || endpoints[0];
      setResponseJson(ep.data);
      setIsLoading(false);
      if (onAddToast) onAddToast(`200 OK — Executed ${selectedEndpoint}`, 'success');
    }, 350);
  };

  const handleCopy = () => {
    if (responseJson) {
      navigator.clipboard.writeText(JSON.stringify(responseJson, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div id="api-reference-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="DocTunes API & Data Schemas" category="Developer APIs" />

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 font-extrabold text-xs">
          <Code2 className="w-3.5 h-3.5" />
          <span>Interactive REST API Console</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          DocTunes API &amp; Data Schemas
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium max-w-3xl leading-relaxed">
          Explore OpenAPI REST endpoints, test live schema payloads, inspect JSON responses, and integrate machine-readable multiverse data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Endpoints List */}
        <div className="lg:col-span-1 space-y-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Available Endpoints</h3>
          {endpoints.map(ep => (
            <button
              key={ep.path}
              onClick={() => {
                setSelectedEndpoint(ep.path);
                setResponseJson(null);
              }}
              className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                selectedEndpoint === ep.path
                  ? 'bg-blue-600/20 border-blue-500/50 shadow-md'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 font-mono text-xs font-bold">
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px]">
                  {ep.method}
                </span>
                <span className="text-white">{ep.path}</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{ep.desc}</p>
            </button>
          ))}
        </div>

        {/* Live Runner Console */}
        <div className="lg:col-span-2 rounded-2xl bg-[#0b101e] border border-slate-800 p-6 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">GET</span>
              <span className="font-bold text-white text-sm">{selectedEndpoint}</span>
            </div>

            <button
              onClick={handleExecute}
              disabled={isLoading}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-blue-600/25 transition cursor-pointer"
            >
              {isLoading ? (
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current" />
              )}
              <span>Try It Out (Send)</span>
            </button>
          </div>

          {/* Response Payload */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-400">Response Payload (JSON):</span>
              {responseJson && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied!' : 'Copy JSON'}</span>
                </button>
              )}
            </div>

            <div className="p-4 rounded-xl bg-black border border-slate-800 font-mono text-xs text-slate-300 min-h-[220px] max-h-[380px] overflow-y-auto">
              {isLoading ? (
                <div className="flex items-center justify-center h-48 text-slate-500">
                  Executing mock API call...
                </div>
              ) : responseJson ? (
                <pre>{JSON.stringify(responseJson, null, 2)}</pre>
              ) : (
                <div className="flex items-center justify-center h-48 text-slate-500">
                  Click &quot;Try It Out (Send)&quot; to inspect response schema.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

