import React from 'react';
import DocsLayout from '../../components/DocsLayout';
import { Settings, Sliders } from 'lucide-react';

export default function DocsConfiguration() {
  return (
    <DocsLayout currentDocPath="/docs/configuration" title="Configuration & Environment Variables">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Configuration &amp; Environment Variables
          </h1>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Configure sub-proxy mapping rules, localization keys, and Vite build parameters.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-base font-bold text-white">Environment Variables (.env)</h3>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-2">
            <div><span className="text-emerald-400"># Canonical Domain Configuration</span></div>
            <div>VITE_PUBLIC_SITE_URL=https://divanshu.doctunes.io</div>
            <div className="pt-2"><span className="text-emerald-400"># Multilingual Translation API Keys</span></div>
            <div>VITE_TRANSLATION_API_KEY=a06bc246-9085-4999-85e1-03c0b4a90956</div>
            <div>VITE_MULTILIPI_KEY=b5a18000-bb72-4db6-ac74-3604c2833b3f</div>
            <div className="pt-2"><span className="text-emerald-400"># Deterministic QA Mode</span></div>
            <div>VITE_QA_DETERMINISTIC_LOCATORS=true</div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-bold text-white">Hreflang Locale Cluster Schema</h3>
          <p className="text-xs text-slate-300">
            Defined in <code className="text-blue-400">src/data/multiverseData.js</code> to populate canonical and hreflang tags:
          </p>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1">
            <span className="text-purple-400">// Sample Locale Cluster</span><br />
            &#123; code: &apos;hi&apos;, name: &apos;Hindi (हिंदी)&apos;, domain: &apos;hi.divanshu.doctunes.io&apos; &#125;<br />
            &#123; code: &apos;ja&apos;, name: &apos;Japanese (日本語)&apos;, domain: &apos;ja.divanshu.doctunes.io&apos; &#125;<br />
            &#123; code: &apos;x-default&apos;, name: &apos;Global&apos;, domain: &apos;divanshu.doctunes.io&apos; &#125;
          </div>
        </div>
      </div>
    </DocsLayout>
  );
}

