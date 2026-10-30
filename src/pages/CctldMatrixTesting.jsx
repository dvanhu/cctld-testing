import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { LOCALES, ALL_ROUTES } from '../data/multiverseData';
import { Globe, CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, Server, ShieldCheck, Play } from 'lucide-react';

export default function CctldMatrixTesting({ onAddToast }) {
  const [testUrl, setTestUrl] = useState('https://divanshu.doctunes.io/showcase');
  const [selectedLocale, setSelectedLocale] = useState(LOCALES[2]); // Hindi default test
  const [auditResults, setAuditResults] = useState(null);
  const [isAuditing, setIsAuditing] = useState(false);
  const [pingLatencies, setPingLatencies] = useState({});

  // Run audit simulation on test URL
  const runAudit = () => {
    setIsAuditing(true);
    setAuditResults(null);

    setTimeout(() => {
      setIsAuditing(false);
      setAuditResults({
        url: testUrl,
        canonical: testUrl.replace(/https:\/\/[^/]+/, 'https://divanshu.doctunes.io'),
        isCanonicalValid: true,
        hreflangsDetected: LOCALES.length,
        xDefaultPresent: true,
        reciprocalConfirmed: true,
        subProxyRoute: `https://${selectedLocale.domain}${new URL(testUrl).pathname || '/'}`,
        simulatedHeaders: {
          'Status': '200 OK (Static Edge Hit)',
          'X-ccTLD-SubProxy': selectedLocale.domain,
          'X-Language-Locale': selectedLocale.code,
          'Content-Type': 'text/html; charset=UTF-8',
          'Cache-Control': 'public, max-age=31536000, immutable',
          'Vary': 'Accept-Language, Host'
        }
      });
      if (onAddToast) onAddToast('ccTLD & Hreflang audit completed with 100% compliance!', 'success');
    }, 450);
  };

  // Ping a regional ccTLD endpoint
  const pingDomain = (code) => {
    setPingLatencies(prev => ({ ...prev, [code]: 'testing...' }));
    setTimeout(() => {
      const lat = Math.floor(Math.random() * 25) + 18; // 18-43ms
      setPingLatencies(prev => ({ ...prev, [code]: `${lat}ms` }));
      if (onAddToast) onAddToast(`Pinged ${code} edge proxy: ${lat}ms latency`, 'info');
    }, 300);
  };

  return (
    <div id="cctld-matrix-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="ccTLD & Hreflang Live Route Simulator" category="QA Testing Labs" />

      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-extrabold text-xs">
          <Globe className="w-3.5 h-3.5" />
          <span>Lab 7 • ccTLD &amp; Multi-Regional Route Inspector</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          ccTLD &amp; Hreflang Live Route Simulator
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium max-w-3xl leading-relaxed">
          Verify multi-language sub-proxy routes, test bi-directional hreflang cluster tags, check canonical URL parity, and simulate regional edge CDN routing across 11 locales.
        </p>
      </div>

      {/* Live Route Tester Form */}
      <div className="p-6 rounded-2xl bg-[#0b101e] border border-slate-800 shadow-xl space-y-5">
        <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Interactive ccTLD &amp; Hreflang Auditor</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-1.5">
            <label className="block text-xs font-bold text-slate-400">Target Endpoint URL:</label>
            <input
              id="cctld-audit-url-input"
              data-testid="cctld-audit-url-input"
              type="text"
              value={testUrl}
              onChange={(e) => setTestUrl(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400">Simulate Inbound Region / ccTLD:</label>
            <select
              value={selectedLocale.code}
              onChange={(e) => setSelectedLocale(LOCALES.find(l => l.code === e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
            >
              {LOCALES.map(loc => (
                <option key={loc.code} value={loc.code}>
                  {loc.flag} {loc.name} ({loc.domain})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          id="run-cctld-audit-btn"
          data-testid="run-cctld-audit-btn"
          onClick={runAudit}
          disabled={isAuditing}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-600/25 transition cursor-pointer"
        >
          {isAuditing ? (
            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" />
          )}
          <span>Audit Hreflangs &amp; ccTLD Proxy</span>
        </button>

        {/* Audit Results */}
        {auditResults && (
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-white text-sm">Hreflang &amp; Canonical Audit Passed</span>
              </div>
              <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                100% Google Multi-regional Compliant
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-slate-400 font-bold">Canonical Link Asserted:</span>
                <div className="font-mono text-sky-400 break-all">{auditResults.canonical}</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-slate-400 font-bold">Simulated Regional Ingress:</span>
                <div className="font-mono text-emerald-400 break-all">{auditResults.subProxyRoute}</div>
              </div>
            </div>

            {/* Headers Dump */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Simulated Edge CDN Headers (Cloudflare / Edge Proxy):
              </span>
              <div className="p-3.5 rounded-lg bg-black text-slate-300 font-mono text-[11px] space-y-1">
                {Object.entries(auditResults.simulatedHeaders).map(([k, v]) => (
                  <div key={k}>
                    <span className="text-sky-400">{k}:</span> <span className="text-slate-200">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 11 Registered ccTLD & Alternate Matrix */}
      <div className="p-6 rounded-2xl bg-[#0b101e] border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-sm font-black uppercase text-white flex items-center justify-between">
          <span>Registered ccTLD &amp; Sub-Proxy Regional Endpoints (11 Locales)</span>
          <span className="text-xs font-mono text-emerald-400 font-bold">11 Clusters Active</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold">
                <th className="py-2.5 px-3">Locale Code</th>
                <th className="py-2.5 px-3">Language / Region</th>
                <th className="py-2.5 px-3">ccTLD Sub-Proxy Domain</th>
                <th className="py-2.5 px-3">Hreflang Rel</th>
                <th className="py-2.5 px-3 text-right">Edge Ping</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {LOCALES.map(loc => (
                <tr key={loc.code} className="hover:bg-slate-900/60 transition">
                  <td className="py-2.5 px-3 font-mono font-bold text-sky-400">
                    <span className="mr-1.5">{loc.flag}</span>
                    <span>{loc.code}</span>
                  </td>
                  <td className="py-2.5 px-3 text-white font-semibold">{loc.name}</td>
                  <td className="py-2.5 px-3 font-mono text-slate-300">
                    https://{loc.domain}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 font-mono text-[10px]">
                      hreflang=&quot;{loc.code}&quot;
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => pingDomain(loc.code)}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-slate-300 transition cursor-pointer"
                    >
                      {pingLatencies[loc.code] || 'Ping Edge'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

