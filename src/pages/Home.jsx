import React from 'react';
import { useRouter } from '../context/RouterContext';
import { HEROES_DATA } from '../data/multiverseData';
import { 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Globe, 
  FileCode, 
  Play, 
  ArrowRight, 
  FileText, 
  Table, 
  MessageSquare, 
  Move, 
  Lock, 
  Terminal, 
  Volume2, 
  Film, 
  CheckCircle2 
} from 'lucide-react';

export default function Home({ onOpenSnippets, onRunHealthCheck, isRunningCheck, onAddToast }) {
  const { navigate } = useRouter();

  const qaTestbeds = [
    {
      path: '/testing/forms',
      title: '1. Form Validations & Logic',
      desc: 'Multi-step forms, regex email checks, password strength meter, async username availability simulation, and conditional tax/company fields.',
      icon: FileText,
      color: 'text-blue-400',
      tag: 'Interactive'
    },
    {
      path: '/testing/tables',
      title: '2. Dynamic Data Grid & Pager',
      desc: '50+ records with live search, column sorting, status filtering, batch actions, CSV export, inline edit/delete, and simulated 2s network latency.',
      icon: Table,
      color: 'text-emerald-400',
      tag: 'Data Heavy'
    },
    {
      path: '/testing/dialogs',
      title: '3. Modals, Alerts & Timers',
      desc: 'Native JS alerts/confirms/prompts, accessible dialogs with focus trapping, nested modals, toast alerts, and 3-second delayed popups for explicit waits.',
      icon: MessageSquare,
      color: 'text-purple-400',
      tag: 'Event Driven'
    },
    {
      path: '/testing/interactions',
      title: '4. Drag & Drop, Uploads & Canvas',
      desc: 'HTML5 Kanban card board with drop zones, drag-and-drop file uploader with progress animation, dual-range price slider, and canvas signature pad.',
      icon: Move,
      color: 'text-amber-400',
      tag: 'Gestures'
    },
    {
      path: '/testing/auth',
      title: '5. Auth, Sessions & 2FA Flow',
      desc: 'Simulated login with 3 autofill roles (Admin, User, Locked), 3-attempt lockout security rule, 6-digit auto-advancing 2FA OTP, and JWT token viewer.',
      icon: Lock,
      color: 'text-rose-400',
      tag: 'Security'
    },
    {
      path: '/testing/api-sandbox',
      title: '6. REST API & Flaky Simulator',
      desc: 'HTTP client tester for GET/POST/PUT/DELETE, response status code spoofer, 0-3000ms latency slider, and flaky retry tester.',
      icon: Terminal,
      color: 'text-sky-400',
      tag: 'Network Mock'
    },
    {
      path: '/testing/cctld-matrix',
      title: '7. ccTLD & Hreflang Simulator',
      desc: 'Live testing tool to simulate global ccTLD visits (.in, .jp, .de, .fr), test HTTP headers, examine hreflang tags, and validate canonical URLs.',
      icon: Globe,
      color: 'text-emerald-300',
      tag: 'SEO Matrix'
    }
  ];

  const handleSpeakHero = (hero) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(hero.quote);
      u.pitch = hero.universe === 'DC' ? 0.8 : 1.1;
      window.speechSynthesis.speak(u);
    }
    if (onAddToast) onAddToast(`Voiced quote from ${hero.name}: "${hero.quote}"`, 'info');
  };

  return (
    <div id="home-portal" className="space-y-12 animate-fadeIn">
      
      {/* Hero Showcase Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-[#0d1424] to-[#110e1e] border border-slate-800 p-8 sm:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-bold text-slate-300 shadow-md">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-white font-extrabold">MARVEL × DC OFFICIAL CROSSOVER</span>
            <span className="text-slate-500">•</span>
            <span className="text-emerald-400 font-mono">100% STATIC PRE-RENDERED (29 PAGES)</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight uppercase">
            The Ultimate Testing Ground for <span className="bg-gradient-to-r from-red-500 via-amber-400 to-blue-500 bg-clip-text text-transparent">QA &amp; Multiverse SEO</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Test multi-language ccTLD sub-proxies, validate Google-compliant hreflang clusters, experiment with superhero dialogue soundboards, and execute deterministic Playwright &amp; Cypress automated test suites.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => navigate('/playground')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-red-600/30 transition hover:scale-105 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Launch Battle Arena</span>
            </button>

            <button
              onClick={() => navigate('/testing/cctld-matrix')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-blue-600/30 transition hover:scale-105 cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>Test ccTLD &amp; Hreflangs</span>
            </button>

            <button
              id="home-run-suite-btn"
              onClick={onRunHealthCheck}
              disabled={isRunningCheck}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border border-slate-700 transition cursor-pointer"
            >
              {isRunningCheck ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Executing 6 Suites...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current text-emerald-400" />
                  <span>Run Suite Health Check</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Platform Real-Time Metrics Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div 
          onClick={() => navigate('/sitemap')} 
          className="p-5 rounded-2xl bg-[#0b101e] border border-slate-800/80 space-y-1 hover:border-slate-700 transition cursor-pointer group"
        >
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center justify-between">
            <span>Pre-rendered Pages</span>
            <FileCode className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-white group-hover:text-emerald-400 transition-colors">29</div>
          <p className="text-[11px] text-slate-400">All routes verified with 200 OK static delivery.</p>
        </div>

        <div 
          onClick={() => navigate('/testing/cctld-matrix')} 
          className="p-5 rounded-2xl bg-[#0b101e] border border-slate-800/80 space-y-1 hover:border-slate-700 transition cursor-pointer group"
        >
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center justify-between">
            <span>ccTLD &amp; Hreflangs</span>
            <Globe className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-black text-white group-hover:text-blue-400 transition-colors">11 Locales</div>
          <p className="text-[11px] text-slate-400">Google Multi-regional alternate clusters mapped.</p>
        </div>

        <div 
          onClick={() => navigate('/showcase')} 
          className="p-5 rounded-2xl bg-[#0b101e] border border-slate-800/80 space-y-1 hover:border-slate-700 transition cursor-pointer group"
        >
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center justify-between">
            <span>Superhero Archives</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-black text-white group-hover:text-amber-400 transition-colors">16 Heroes</div>
          <p className="text-[11px] text-slate-400">Combat matrices, quotes &amp; soundboards.</p>
        </div>

        <div 
          onClick={() => onOpenSnippets()} 
          className="p-5 rounded-2xl bg-[#0b101e] border border-slate-800/80 space-y-1 hover:border-slate-700 transition cursor-pointer group"
        >
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center justify-between">
            <span>QA Determinism</span>
            <ShieldCheck className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-black text-white group-hover:text-purple-400 transition-colors">100%</div>
          <p className="text-[11px] text-slate-400">Immutable IDs &amp; data-testid attributes.</p>
        </div>
      </div>

      {/* Featured Superheroes Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
              Featured Superhero Roster
            </h2>
            <p className="text-xs text-slate-400">
              Summon voiced dialogues and examine power matrices directly from the home portal.
            </p>
          </div>
          <button
            onClick={() => navigate('/showcase')}
            className="text-xs font-bold text-sky-400 hover:text-white flex items-center gap-1 transition cursor-pointer"
          >
            <span>View All 16 Heroes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HEROES_DATA.slice(0, 4).map(hero => (
            <div
              key={hero.id}
              className="p-5 rounded-2xl bg-[#0b101e] border border-slate-800 hover:border-slate-700 shadow-xl space-y-3 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <span className="text-3xl">{hero.avatar}</span>
                  <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded ${
                    hero.universe === 'Marvel' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {hero.universe}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mt-2">{hero.name}</h3>
                <p className="text-xs text-slate-400">{hero.realName}</p>
                <p className="text-xs italic text-slate-300 mt-2 bg-slate-950 p-2.5 rounded-lg border border-slate-850 line-clamp-2">
                  &ldquo;{hero.quote}&rdquo;
                </p>
              </div>

              <button
                onClick={() => handleSpeakHero(hero)}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Voice Quote</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 7 QA Testing Testbeds Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
              7 Dedicated QA Testing Laboratories
            </h2>
            <p className="text-xs text-slate-400">
              Engineered with deterministic DOM selectors for Playwright, Cypress, and Selenium automation.
            </p>
          </div>
          <button
            onClick={() => onOpenSnippets()}
            className="text-xs font-bold text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Automation Snippets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {qaTestbeds.map((bed, idx) => {
            const Icon = bed.icon;
            return (
              <div
                key={idx}
                onClick={() => navigate(bed.path)}
                className="p-6 rounded-2xl bg-[#0b101e] border border-slate-800 hover:border-slate-700 shadow-xl space-y-3 cursor-pointer group transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className={`w-5 h-5 ${bed.color}`} />
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {bed.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors mt-2">
                    {bed.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    {bed.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-slate-400 group-hover:text-white">
                  <span>Open Lab</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

