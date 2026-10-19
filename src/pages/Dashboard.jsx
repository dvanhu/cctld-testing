import React from 'react';
import { 
  Sparkles, 
  FileText, 
  Table, 
  MessageSquare, 
  Move, 
  Lock, 
  Terminal, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  Play,
  Layers,
  Code
} from 'lucide-react';

export default function Dashboard({ setActivePage, onOpenSnippets, onRunHealthCheck }) {
  const testSuites = [
    {
      id: 'forms',
      title: 'Form Validations & Logic',
      description: 'Multi-step forms, regex email checks, password strength meter, async username availability simulation, and conditional tax/company fields.',
      icon: FileText,
      color: 'from-blue-500 to-cyan-500',
      badge: 'Interactive',
      locators: 12,
      tags: ['Async Validation', 'Conditional Inputs', 'Sliders']
    },
    {
      id: 'tables',
      title: 'Dynamic Data Grid & Pager',
      description: '50+ records with live search, column sorting, status filtering, batch actions, CSV export, inline edit/delete, and simulated 2s network latency.',
      icon: Table,
      color: 'from-emerald-500 to-teal-500',
      badge: 'Data Heavy',
      locators: 14,
      tags: ['Pagination', 'Multi-Sort', 'Network Delay']
    },
    {
      id: 'dialogs',
      title: 'Modals, Alerts & Timers',
      description: 'Native JS alerts/confirms/prompts, accessible dialogs with focus trapping, nested modals, toast alerts, and 3-second delayed popups for explicit waits.',
      icon: MessageSquare,
      color: 'from-purple-500 to-pink-500',
      badge: 'Event Driven',
      locators: 10,
      tags: ['Delayed Popups', 'Focus Trap', 'Toast Stack']
    },
    {
      id: 'interactions',
      title: 'Drag & Drop, Uploads & Canvas',
      description: 'HTML5 Kanban card board with drop zones, drag-and-drop file uploader with progress animation, dual-range price slider, and canvas signature pad.',
      icon: Move,
      color: 'from-amber-500 to-orange-500',
      badge: 'Gestures',
      locators: 9,
      tags: ['HTML5 DragDrop', 'File Upload', 'HTML Canvas']
    },
    {
      id: 'auth',
      title: 'Auth, Sessions & 2FA Flow',
      description: 'Simulated login with 3 autofill roles (Admin, User, Locked), 3-attempt lockout security rule, 6-digit auto-advancing 2FA OTP, and JWT token viewer.',
      icon: Lock,
      color: 'from-rose-500 to-red-500',
      badge: 'Security',
      locators: 11,
      tags: ['2FA OTP', 'Local Storage', 'Lockout Logic']
    },
    {
      id: 'api',
      title: 'REST API & Flaky Simulator',
      description: 'HTTP client tester for GET/POST/PUT/DELETE, response status code spoofer, 0-3000ms latency slider, and flaky retry tester (fails twice, succeeds on 3rd).',
      icon: Terminal,
      color: 'from-indigo-500 to-violet-500',
      badge: 'Network Mock',
      locators: 8,
      tags: ['Status Spoofer', 'Latency Slider', 'Flaky Retry']
    }
  ];

  return (
    <div id="dashboard-page" className="space-y-8 animate-fadeIn">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950/40 to-slate-900 border border-slate-800 p-8 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Comprehensive Test Arena • 7 Testing Pages</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            The Ultimate Playground for <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">QA & Automation</span>
          </h1>

          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
            Designed specifically for automated and manual test engineering. Featuring deterministic DOM locators, async network states, custom form components, drag-and-drop, 2FA workflows, and API network mocking.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              id="hero-run-suite-btn"
              onClick={onRunHealthCheck}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Simulate Suite Automation</span>
            </button>

            <button
              id="hero-view-snippets-btn"
              onClick={onOpenSnippets}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-slate-700 transition"
            >
              <Code className="w-4 h-4 text-blue-400" />
              <span>View Code Cheat Sheet</span>
            </button>
          </div>
        </div>

        {/* Live metric cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-800/80">
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 font-medium">Testing Modules</div>
            <div className="text-2xl font-bold text-white mt-1">7 Pages</div>
            <div className="text-[11px] text-emerald-400 mt-0.5 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Fully Operational
            </div>
          </div>
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 font-medium">Deterministic Locators</div>
            <div className="text-2xl font-bold text-white mt-1">60+ IDs</div>
            <div className="text-[11px] text-blue-400 mt-0.5 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Zero ID Ambiguity
            </div>
          </div>
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 font-medium">Framework Ready</div>
            <div className="text-2xl font-bold text-white mt-1">Cypress / PW</div>
            <div className="text-[11px] text-purple-400 mt-0.5 flex items-center gap-1">
              <Cpu className="w-3 h-3" /> Playwright & Selenium
            </div>
          </div>
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 font-medium">Async & Flaky Sim</div>
            <div className="text-2xl font-bold text-white mt-1">Real Time</div>
            <div className="text-[11px] text-amber-400 mt-0.5 flex items-center gap-1">
              <Zap className="w-3 h-3" /> Practicing Waits
            </div>
          </div>
        </div>
      </div>

      {/* Test Arena Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white">Select a Testing Arena</h2>
            <p className="text-xs text-slate-400">Click any card to start testing manual and automated workflows</p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            6 Specialized Labs
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testSuites.map((suite) => {
            const Icon = suite.icon;
            return (
              <div
                key={suite.id}
                id={`card-suite-${suite.id}`}
                onClick={() => setActivePage(suite.id)}
                className="group relative bg-slate-900/70 hover:bg-slate-850/90 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-blue-500/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${suite.color} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {suite.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {suite.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {suite.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {suite.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Explore Lab ({suite.locators} Locators)</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
