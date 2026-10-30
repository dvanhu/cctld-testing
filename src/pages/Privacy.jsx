import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { Shield } from 'lucide-react';

export default function Privacy() {
  return (
    <div id="privacy-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Privacy Policy & Terms of Use" category="Legal" />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <Shield className="w-3.5 h-3.5 text-blue-400" />
          <span>Telemetry &amp; Data Rights</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Privacy Policy &amp; Terms of Use
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Last updated: October 30, 2026. Zero private cookies, zero user surveillance, 100% GDPR compliant.
        </p>
      </div>

      <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#0b101e] border border-slate-800 shadow-xl space-y-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <h3 className="text-base font-black text-white">1. Zero Server-Side Logging</h3>
        <p>
          Because this platform is distributed as a 100% static export, we do not maintain centralized user databases, nor do we track personally identifiable browsing histories across the Multiverse.
        </p>

        <h3 className="text-base font-black text-white">2. Local Storage and Client Sessions</h3>
        <p>
          Any authentication tokens, 2FA sequences, or language preferences saved during testing remain solely inside your browser&apos;s <code>localStorage</code> or <code>sessionStorage</code>.
        </p>

        <h3 className="text-base font-black text-white">3. Third-Party CDNs &amp; Translation Scripts</h3>
        <p>
          Third-party static libraries (such as multilingual-live.com and multilipi.com) are loaded strictly to simulate real-time localized DOM translation and ccTLD proxy routing.
        </p>
      </div>
    </div>
  );
}
