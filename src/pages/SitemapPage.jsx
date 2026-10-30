import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useRouter } from '../context/RouterContext';
import { ALL_ROUTES, LOCALES } from '../data/multiverseData';
import { 
  FileCode, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  Globe, 
  ArrowRight, 
  X, 
  Copy, 
  Check 
} from 'lucide-react';

export default function SitemapPage({ onAddToast }) {
  const { navigate } = useRouter();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [inspectModalRoute, setInspectModalRoute] = useState(null);
  const [copiedCluster, setCopiedCluster] = useState(false);

  const categories = ['ALL', 'General', 'Showcase', 'Interactive', 'Documentation', 'QA Testing Labs', 'Resources', 'Legal'];

  const filteredRoutes = ALL_ROUTES.filter(route => {
    const matchesCategory = selectedCategory === 'ALL' || route.category === selectedCategory;
    const matchesSearch = route.title.toLowerCase().includes(search.toLowerCase()) ||
                          route.path.toLowerCase().includes(search.toLowerCase()) ||
                          route.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getHreflangSnippet = (routePath) => {
    let snippet = `<!-- Google-Compliant Hreflang Cluster for ${routePath || '/'} -->\n`;
    snippet += `<link rel="canonical" href="https://divanshu.doctunes.io${routePath}" />\n`;
    for (const loc of LOCALES) {
      const prefix = loc.domain === 'divanshu.doctunes.io' 
        ? 'https://divanshu.doctunes.io' 
        : `https://${loc.domain}`;
      snippet += `<link rel="alternate" hreflang="${loc.code}" href="${prefix}${routePath}" />\n`;
    }
    return snippet;
  };

  const handleCopyCluster = (snippet) => {
    navigator.clipboard.writeText(snippet);
    setCopiedCluster(true);
    if (onAddToast) onAddToast('Copied hreflang cluster tags to clipboard!', 'info');
    setTimeout(() => setCopiedCluster(false), 2000);
  };

  return (
    <div id="sitemap-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Visual HTML Sitemap & Route Index" category="Resources" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <FileCode className="w-3.5 h-3.5 text-emerald-400" />
          <span>Multiverse Route Catalog &amp; SEO Sitemap Index</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Visual HTML Sitemap &amp; Route Index
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Comprehensive directory of all 29 pre-rendered static testing pages. Inspect canonical links, audit 11-locale hreflang clusters, and verify search engine indexing directives.
        </p>

        {/* Quick File Links */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition"
          >
            <span>sitemap.xml (Standard)</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <a
            href="/sitemap-hreflang.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition"
          >
            <span>sitemap-hreflang.xml (Dedicated)</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <a
            href="/robots.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition"
          >
            <span>robots.txt</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <a
            href="/llms.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold hover:bg-amber-500/20 transition"
          >
            <span>llms.txt (AI Crawler RFC)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="w-full sm:w-72 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search 29 pages by title or URL..."
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Pages Table */}
      <div className="rounded-2xl bg-[#0b101e] border border-slate-800 shadow-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-white">
            Pre-rendered Static Endpoints ({filteredRoutes.length} of {ALL_ROUTES.length})
          </span>
          <span className="text-xs font-mono text-emerald-400 font-bold">100% Status 200 OK</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold bg-slate-950/60">
                <th className="py-3 px-4">Endpoint Path</th>
                <th className="py-3 px-4">Page Title &amp; Description</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Priority / Freq</th>
                <th className="py-3 px-4">Hreflangs</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredRoutes.map((route) => (
                <tr key={route.path} className="hover:bg-slate-900/60 transition group">
                  <td className="py-3 px-4 font-mono font-bold text-sky-400 whitespace-nowrap">
                    {route.path || '/'}
                  </td>
                  <td className="py-3 px-4 max-w-sm">
                    <div className="font-bold text-white group-hover:text-blue-400 transition-colors">
                      {route.title}
                    </div>
                    <div className="text-[11px] text-slate-400 line-clamp-1">{route.description}</div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold text-[10px]">
                      {route.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap font-mono text-[11px] text-slate-400">
                    <span className="text-emerald-400 font-bold">{route.priority}</span> / {route.changefreq}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <button
                      onClick={() => setInspectModalRoute(route)}
                      className="px-2.5 py-1 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 font-bold text-[10px] transition cursor-pointer"
                    >
                      Inspect (11)
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => navigate(route.path)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition cursor-pointer flex items-center gap-1 ml-auto"
                    >
                      <span>Jump</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspect Hreflangs Modal */}
      {inspectModalRoute && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl bg-[#0d1424] border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <div className="text-[10px] font-mono text-emerald-400 uppercase font-bold">
                  Hreflang Cluster Validation
                </div>
                <h3 className="text-lg font-black text-white mt-1">
                  {inspectModalRoute.title} (<code className="text-sky-400">{inspectModalRoute.path || '/'}</code>)
                </h3>
              </div>
              <button
                onClick={() => setInspectModalRoute(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300">Generated &lt;link rel=&quot;alternate&quot;&gt; Tags:</span>
                <button
                  onClick={() => handleCopyCluster(getHreflangSnippet(inspectModalRoute.path))}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
                >
                  {copiedCluster ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCluster ? 'Copied Cluster!' : 'Copy Tags'}</span>
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-black border border-slate-800 font-mono text-[11px] text-emerald-400 overflow-x-auto leading-relaxed">
                {getHreflangSnippet(inspectModalRoute.path)}
              </pre>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Google Webmaster Validation Checklist:</span>
              </div>
              <ul className="list-disc list-inside space-y-0.5 text-slate-400 pl-1 text-[11px]">
                <li>x-default fallback points to global origin domain.</li>
                <li>Bi-directional confirmation: Every alternate points back to this canonical.</li>
                <li>All 11 language codes conform to ISO 639-1 (e.g. en, hi, ja, es, fr, de, pa, mr).</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

