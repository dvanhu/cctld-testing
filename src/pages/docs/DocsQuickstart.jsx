import React from 'react';
import DocsLayout from '../../components/DocsLayout';
import { Terminal, Copy, Check, CheckCircle2 } from 'lucide-react';

export default function DocsQuickstart({ onAddToast }) {
  const [copiedIndex, setCopiedIndex] = React.useState(null);

  const copyCode = (code, index) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    if (onAddToast) onAddToast('Copied to clipboard!', 'info');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <DocsLayout currentDocPath="/docs/quickstart" title="Quickstart: 100% Static Documentation Setup">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Quickstart: 100% Static Documentation Setup
          </h1>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Get up and running with the Marvel × DC Multiverse testing and documentation starter kit in less than 3 minutes.
          </p>
        </div>

        {/* Step 1 */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 text-xs flex items-center justify-center font-bold">1</span>
            <span>Clone Repository &amp; Install Dependencies</span>
          </h3>
          <p className="text-xs text-slate-300">
            Use your preferred package manager (npm, pnpm, or bun) to install all workspace dependencies.
          </p>
          <div className="relative rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-200">
            <button
              onClick={() => copyCode('git clone https://github.com/divanshu/multiverse-docs.git\ncd multiverse-docs\nnpm install', 1)}
              className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              {copiedIndex === 1 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <code>
              git clone https://github.com/divanshu/multiverse-docs.git<br />
              cd multiverse-docs<br />
              npm install
            </code>
          </div>
        </div>

        {/* Step 2 */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 text-xs flex items-center justify-center font-bold">2</span>
            <span>Launch Local Development Server</span>
          </h3>
          <p className="text-xs text-slate-300">
            Starts the Vite high-speed dev server with Hot Module Replacement (HMR).
          </p>
          <div className="relative rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-200">
            <button
              onClick={() => copyCode('npm run dev', 2)}
              className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              {copiedIndex === 2 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <code>npm run dev</code>
          </div>
          <div className="text-xs text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>Ready in ~250ms at http://localhost:5173</span>
          </div>
        </div>

        {/* Step 3 */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 text-xs flex items-center justify-center font-bold">3</span>
            <span>Build 100% Static Distribution &amp; Sitemaps</span>
          </h3>
          <p className="text-xs text-slate-300">
            Compiles minified HTML/CSS/JS and generates Google-compliant XML sitemaps, hreflangs, and llms.txt into <code className="text-blue-400">dist/</code>.
          </p>
          <div className="relative rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-200">
            <button
              onClick={() => copyCode('npm run build\nnode scripts/generate-seo.js', 3)}
              className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              {copiedIndex === 3 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <code>
              npm run build<br />
              node scripts/generate-seo.js
            </code>
          </div>
        </div>
      </div>
    </DocsLayout>
  );
}

