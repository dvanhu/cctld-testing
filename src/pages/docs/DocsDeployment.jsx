import React from 'react';
import DocsLayout from '../../components/DocsLayout';
import { Cloud, CheckCircle2 } from 'lucide-react';

export default function DocsDeployment() {
  return (
    <DocsLayout currentDocPath="/docs/deployment" title="Deploying Static Documentation Anywhere">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Deploying Static Documentation Anywhere
          </h1>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Deploy to Cloudflare Pages, Vercel, Netlify, GitHub Pages, or Docker containers with zero runtime dependencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span>Cloudflare Pages</span>
            </h3>
            <p className="text-xs text-slate-400">
              Build command: <code className="text-slate-200">npm run build</code><br />
              Output directory: <code className="text-slate-200">dist</code><br />
              Supports automatic edge compression (Brotli) and wildcard ccTLD subdomains.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
              <span>Vercel Static</span>
            </h3>
            <p className="text-xs text-slate-400">
              Framework preset: <code className="text-slate-200">Vite</code><br />
              Output directory: <code className="text-slate-200">dist</code><br />
              Automatic immutable asset cache headers for all hashed static bundles.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white">Cloudflare Worker Proxy Recipe</h3>
          <pre className="p-3.5 rounded-lg bg-black text-slate-300 font-mono text-[11px] overflow-x-auto">
{`export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname; // e.g. hi.divanshu.doctunes.io
    
    // Reverse proxy to origin static bucket
    const response = await fetch(request);
    const newHeaders = new Headers(response.headers);
    newHeaders.set('X-ccTLD-SubProxy', host);
    
    return new Response(response.body, {
      status: response.status,
      headers: newHeaders
    });
  }
};`}
          </pre>
        </div>
      </div>
    </DocsLayout>
  );
}

