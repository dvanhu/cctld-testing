import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { Cloud, ExternalLink } from 'lucide-react';

export default function Integrations({ onAddToast }) {
  const tools = [
    { name: 'GitHub Actions', category: 'CI / CD', desc: 'Run automated Playwright regression tests on every push and PR.', status: 'Connected' },
    { name: 'Cloudflare Pages & Workers', category: 'Edge CDN', desc: 'Sub-proxy routing across regional ccTLDs with 300+ edge locations.', status: 'Active' },
    { name: 'Vercel Static', category: 'Deployment', desc: 'Instant preview deployments and static asset caching.', status: 'Supported' },
    { name: 'Docker Container Engine', category: 'Virtualization', desc: 'Pre-packaged headless Chrome and Firefox container runners.', status: 'Supported' },
    { name: 'Datadog APM', category: 'Observability', desc: 'Track real-user latency, core web vitals, and HTTP error anomalies.', status: 'Supported' },
    { name: 'Slack Notifications', category: 'Alerts', desc: 'Instant pass/fail test notifications routed to your engineering channels.', status: 'Connected' },
    { name: 'Jira Software', category: 'Issue Tracking', desc: 'Automatically file bug tickets when deterministic QA suites fail.', status: 'Supported' }
  ];

  return (
    <div id="integrations-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Cloud Tools & Integrations 🎈" category="Resources" />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <Cloud className="w-3.5 h-3.5 text-blue-400" />
          <span>Ecosystem &amp; Cloud Connectors</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Cloud Tools &amp; Integrations! 🎈
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Connect your static documentation and QA testing testbeds with world-class CI/CD, cloud deployment, and telemetry tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-[#0b101e] border border-slate-800 shadow-xl space-y-3 hover:border-slate-700 transition"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                {tool.category}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {tool.status}
              </span>
            </div>

            <h3 className="text-base font-black text-white">{tool.name}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{tool.desc}</p>

            <div className="pt-3 border-t border-slate-800/80">
              <button
                onClick={() => onAddToast && onAddToast(`Configured connector for ${tool.name}`, 'info')}
                className="text-xs text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>Configure Integration</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
