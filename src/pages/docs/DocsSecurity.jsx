import React from 'react';
import DocsLayout from '../../components/DocsLayout';
import { ShieldCheck, Lock, AlertTriangle } from 'lucide-react';

export default function DocsSecurity() {
  return (
    <DocsLayout currentDocPath="/docs/security" title="Security Architecture & Hardening Guide">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Security Architecture &amp; Hardening Guide
          </h1>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Protecting static assets, isolating third-party scripts, and hardening client-side storage.
          </p>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Content Security Policy (CSP) Directives</span>
            </h3>
            <p className="text-xs text-slate-300">
              Only authorized CDNs (multilingual-live.com, multilipi.com, fonts.googleapis.com) are permitted in script-src and style-src rules.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-400" />
              <span>Client-Side Secret Sanitization</span>
            </h3>
            <p className="text-xs text-slate-300">
              Zero backend database passwords or private API tokens are embedded inside static client bundles. All mock authentications execute in local memory.
            </p>
          </div>
        </div>
      </div>
    </DocsLayout>
  );
}

