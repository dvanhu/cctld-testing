import React from 'react';
import DocsLayout from '../../components/DocsLayout';
import { Check, Copy } from 'lucide-react';

export default function DocsCli({ onAddToast }) {
  const [copiedCmd, setCopiedCmd] = React.useState(null);

  const copy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    if (onAddToast) onAddToast(`Copied command: ${text}`, 'info');
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const cliCommands = [
    {
      cmd: 'npm run dev',
      desc: 'Starts local Vite dev server with instant HMR and mock API intercepts.'
    },
    {
      cmd: 'npm run build',
      desc: 'Builds production bundle to dist/ with optimized tree-shaking.'
    },
    {
      cmd: 'node scripts/generate-seo.js',
      desc: 'Generates public/sitemap.xml, public/sitemap-hreflang.xml, and public/llms.txt.'
    },
    {
      cmd: 'npx playwright test',
      desc: 'Runs full automated headless browser test suite against all deterministic locators.'
    },
    {
      cmd: 'npm run preview',
      desc: 'Locally tests the exact production dist/ build on an HTTP server.'
    }
  ];

  return (
    <DocsLayout currentDocPath="/docs/cli" title="Command Line Tools & Build Automation">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Command Line Tools &amp; Build Automation
          </h1>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Essential CLI commands to test, audit SEO tags, generate XML sitemaps, and run deterministic tests.
          </p>
        </div>

        <div className="space-y-4">
          {cliCommands.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <code className="text-xs font-mono font-bold text-sky-400 bg-sky-950/40 px-2.5 py-1 rounded border border-sky-500/20">
                  {item.cmd}
                </code>
                <button
                  onClick={() => copy(item.cmd, idx)}
                  className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
                  title="Copy command"
                >
                  {copiedCmd === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <p className="text-xs text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </DocsLayout>
  );
}
