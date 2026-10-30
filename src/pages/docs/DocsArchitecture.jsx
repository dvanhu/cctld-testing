import React from 'react';
import DocsLayout from '../../components/DocsLayout';
import { Layers } from 'lucide-react';

export default function DocsArchitecture() {
  return (
    <DocsLayout currentDocPath="/docs/architecture" title="Static Architecture & Edge Delivery Model">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Static Architecture &amp; Edge Delivery Model
          </h1>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            How the platform delivers sub-50ms static experiences globally while simulating ccTLD reverse proxy routes without runtime server infrastructure.
          </p>
        </div>

        {/* Architecture Flow Diagram */}
        <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
          <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Edge Request &amp; ccTLD Routing Lifecycle</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-mono font-bold text-blue-400 uppercase">Step 1: Ingress</span>
              <div className="font-bold text-white">Client Browser / Crawler</div>
              <p className="text-slate-400 text-[11px]">
                Request hits ccTLD (e.g. <code className="text-sky-300">hi.divanshu.doctunes.io</code> or <code className="text-sky-300">ja.divanshutora.in</code>).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">Step 2: Edge Proxy</span>
              <div className="font-bold text-white">Edge Middleware</div>
              <p className="text-slate-400 text-[11px]">
                Cloudflare Worker / Next.js middleware inspects Host header and sets regional locale cookie.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-mono font-bold text-purple-400 uppercase">Step 3: Cache Hit</span>
              <div className="font-bold text-white">Zero-Server Static Cache</div>
              <p className="text-slate-400 text-[11px]">
                Pre-rendered static HTML with hreflangs &amp; canonical headers served with 1-year immutable cache.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">Step 4: Hydration</span>
              <div className="font-bold text-white">Client Hydration</div>
              <p className="text-slate-400 text-[11px]">
                Instant React 19 hydration; translation scripts or localized assets stream seamlessly.
              </p>
            </div>
          </div>
        </div>

        {/* Caching Headers Specification */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-white">HTTP Header Strategy</h3>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1">
            <div><span className="text-blue-400">Cache-Control:</span> public, max-age=31536000, immutable</div>
            <div><span className="text-blue-400">X-Content-Type-Options:</span> nosniff</div>
            <div><span className="text-blue-400">X-Frame-Options:</span> DENY</div>
            <div><span className="text-blue-400">Vary:</span> Accept-Language, Host</div>
          </div>
        </div>
      </div>
    </DocsLayout>
  );
}
