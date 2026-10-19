import React from 'react';
import { 
  ShieldCheck, 
  FileText, 
  Table, 
  MessageSquare, 
  Move, 
  Lock, 
  Terminal, 
  Sparkles,
  Code2,
  CheckCircle2,
  Play
} from 'lucide-react';

export default function Navbar({ activePage, setActivePage, onOpenSnippets, onRunHealthCheck, isRunningCheck }) {
  const navItems = [
    { id: 'dashboard', label: 'Hub Overview', icon: Sparkles },
    { id: 'forms', label: '1. Form Validations', icon: FileText },
    { id: 'tables', label: '2. Dynamic Tables', icon: Table },
    { id: 'dialogs', label: '3. Modals & Alerts', icon: MessageSquare },
    { id: 'interactions', label: '4. Drag & Uploads', icon: Move },
    { id: 'auth', label: '5. Auth & 2FA', icon: Lock },
    { id: 'api', label: '6. REST API Sandbox', icon: Terminal },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0b1120]/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div 
            id="brand-logo"
            onClick={() => setActivePage('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                  TestArena QA
                </span>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Ready
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Automated & Manual QA Practice Ground</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="global-view-snippets-btn"
              data-testid="view-code-snippets"
              onClick={onOpenSnippets}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              title="View Automation Test Code (Playwright/Cypress/Selenium)"
            >
              <Code2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Test Code Snippets</span>
            </button>

            <button
              id="global-run-suite-btn"
              data-testid="run-test-suite"
              onClick={onRunHealthCheck}
              disabled={isRunningCheck}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-md transition ${
                isRunningCheck
                  ? 'bg-amber-600/80 text-white cursor-wait animate-pulse'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-600/25 hover:shadow-lg'
              }`}
            >
              {isRunningCheck ? (
                <>
                  <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Running Suite...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Run Suite Test</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Navigation tabs */}
        <nav className="flex space-x-1 overflow-x-auto py-2 scrollbar-none border-t border-slate-800/80">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                data-testid={`nav-item-${item.id}`}
                onClick={() => setActivePage(item.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 shadow-sm shadow-blue-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
