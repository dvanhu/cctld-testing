import React from 'react';
import { useRouter } from '../context/RouterContext';
import Breadcrumbs from './Breadcrumbs';
import { 
  BookOpen, 
  Terminal, 
  Layers, 
  Cpu, 
  Settings, 
  Cloud, 
  ShieldCheck, 
  Code2 
} from 'lucide-react';

export default function DocsLayout({ currentDocPath, title, children }) {
  const { navigate } = useRouter();

  const docNavItems = [
    { label: 'Manual Overview', path: '/docs', icon: BookOpen },
    { label: 'Quickstart Guide', path: '/docs/quickstart', icon: Cpu },
    { label: 'Edge Architecture', path: '/docs/architecture', icon: Layers },
    { label: 'CLI Tools & Flags', path: '/docs/cli', icon: Terminal },
    { label: 'Configuration & Env', path: '/docs/configuration', icon: Settings },
    { label: 'Deploying Anywhere', path: '/docs/deployment', icon: Cloud },
    { label: 'Security & Hardening', path: '/docs/security', icon: ShieldCheck },
    { label: 'API Reference Schemas', path: '/api-reference', icon: Code2 }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <Breadcrumbs title={title} category="Documentation" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Docs Sidebar */}
        <aside className="lg:col-span-1 space-y-4">
          <div className="p-4 rounded-2xl bg-[#0b101e] border border-slate-800 space-y-3 sticky top-24">
            <div className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-2 pb-2 border-b border-slate-800">
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span>Hero Academy Docs</span>
            </div>

            <nav className="space-y-1">
              {docNavItems.map(item => {
                const Icon = item.icon;
                const isActive = currentDocPath === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-left transition cursor-pointer ${
                      isActive
                        ? 'bg-blue-600/20 text-white font-bold border border-blue-500/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-850 hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500">
              <span>Looking for live testbeds? Jump to </span>
              <button
                onClick={() => navigate('/testing/forms')}
                className="text-emerald-400 font-bold hover:underline cursor-pointer"
              >
                QA Testing Labs (7)
              </button>
            </div>
          </div>
        </aside>

        {/* Right Main Content */}
        <main className="lg:col-span-3 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0b101e] border border-slate-800 shadow-xl space-y-6 text-slate-200">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
