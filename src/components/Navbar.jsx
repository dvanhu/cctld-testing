import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import LocaleSelector from './LocaleSelector';
import { 
  ShieldCheck, 
  Search, 
  Code2, 
  Play, 
  Menu, 
  X, 
  Zap, 
  FileText, 
  Table, 
  MessageSquare, 
  Move, 
  Lock, 
  Terminal, 
  Globe, 
  ChevronDown 
} from 'lucide-react';

export default function Navbar({ onOpenSnippets, onOpenSearch, onRunHealthCheck, isRunningCheck, onToast }) {
  const { currentPath, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [docsDropdownOpen, setDocsDropdownOpen] = useState(false);
  const [labsDropdownOpen, setLabsDropdownOpen] = useState(false);

  const mainNavLinks = [
    { label: 'CHARACTERS', path: '/showcase' },
    { label: 'MOVIES & TV', path: '/starters' },
    { label: 'BATTLE ARENA', path: '/playground' },
    { label: 'PRICING', path: '/pricing' },
    { label: 'BLOG', path: '/blog' },
    { label: 'SITEMAP', path: '/sitemap' }
  ];

  const docsLinks = [
    { label: 'Manual Overview', path: '/docs' },
    { label: 'Quickstart (3-Min)', path: '/docs/quickstart' },
    { label: 'Edge Architecture', path: '/docs/architecture' },
    { label: 'CLI Tools & Flags', path: '/docs/cli' },
    { label: 'Configuration & Env', path: '/docs/configuration' },
    { label: 'Deploying Anywhere', path: '/docs/deployment' },
    { label: 'Security & Hardening', path: '/docs/security' },
    { label: 'DocTunes API Reference', path: '/api-reference' }
  ];

  const qaLabsLinks = [
    { label: '1. Form Validations', path: '/testing/forms', icon: FileText },
    { label: '2. Dynamic Tables', path: '/testing/tables', icon: Table },
    { label: '3. Modals & Alerts', path: '/testing/dialogs', icon: MessageSquare },
    { label: '4. Drag & Drop / Uploads', path: '/testing/interactions', icon: Move },
    { label: '5. Auth & 2FA Flow', path: '/testing/auth', icon: Lock },
    { label: '6. REST API Sandbox', path: '/testing/api-sandbox', icon: Terminal },
    { label: '7. ccTLD & Hreflang Matrix', path: '/testing/cctld-matrix', icon: Globe }
  ];

  const handleNav = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
    setDocsDropdownOpen(false);
    setLabsDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#090e1a]/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-4">
          
          {/* Dual Brand Logos (Marvel × DC) */}
          <button
            id="brand-logo"
            onClick={() => handleNav('/')}
            className="flex items-center gap-3 group shrink-0 text-left cursor-pointer focus:outline-none"
          >
            <div className="flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-xl border border-slate-700/80 shadow-md group-hover:border-slate-500 transition-all">
              {/* DC round logo */}
              <div 
                className="inline-flex items-center justify-center bg-[#004f9f] text-white font-black rounded-full w-7 h-7 sm:w-8 sm:h-8 border-2 border-white/90 shadow-md select-none"
                style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
              >
                <span className="text-[11px] sm:text-xs font-black tracking-normal leading-none">DC</span>
              </div>
              <span className="text-slate-400 font-black text-xs px-0.5">✕</span>
              {/* Marvel red rectangle logo */}
              <div 
                className="inline-flex items-center justify-center bg-[#e62429] px-2 sm:px-2.5 py-1 text-white font-black tracking-tighter uppercase select-none rounded-[2px] shadow-md h-7 sm:h-8"
                style={{ fontFamily: "Impact, 'Arial Black', sans-serif" }}
              >
                <span className="text-xs sm:text-sm tracking-wider font-extrabold leading-none">MARVEL</span>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-black text-base sm:text-lg tracking-tight text-white group-hover:text-sky-400 transition-colors uppercase">
                  MULTIVERSE
                </span>
                <span className="text-[9px] uppercase font-black tracking-widest px-1.5 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/30">
                  OFFICIAL
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider hidden sm:inline">
                DC Entertainment × Marvel Studios • QA Testing Hub
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5">
            {/* Characters */}
            <button
              onClick={() => handleNav('/showcase')}
              className={`py-1 text-xs font-black tracking-wider uppercase transition-colors border-b-2 cursor-pointer ${
                currentPath === '/showcase'
                  ? 'text-white border-red-500'
                  : 'text-slate-300 hover:text-white border-transparent hover:border-slate-500'
              }`}
            >
              CHARACTERS
            </button>

            {/* Movies & TV */}
            <button
              onClick={() => handleNav('/starters')}
              className={`py-1 text-xs font-black tracking-wider uppercase transition-colors border-b-2 cursor-pointer ${
                currentPath === '/starters'
                  ? 'text-white border-blue-500'
                  : 'text-slate-300 hover:text-white border-transparent hover:border-slate-500'
              }`}
            >
              MOVIES &amp; TV
            </button>

            {/* Battle Arena */}
            <button
              onClick={() => handleNav('/playground')}
              className={`py-1 text-xs font-black tracking-wider uppercase transition-colors border-b-2 flex items-center gap-1 cursor-pointer ${
                currentPath === '/playground'
                  ? 'text-amber-400 border-amber-400'
                  : 'text-slate-300 hover:text-amber-400 border-transparent hover:border-slate-500'
              }`}
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>BATTLE ARENA</span>
            </button>

            {/* Documentation Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setDocsDropdownOpen(!docsDropdownOpen);
                  setLabsDropdownOpen(false);
                }}
                className={`py-1 text-xs font-black tracking-wider uppercase transition-colors border-b-2 flex items-center gap-1 cursor-pointer ${
                  currentPath.startsWith('/docs') || currentPath === '/api-reference'
                    ? 'text-sky-400 border-sky-400'
                    : 'text-slate-300 hover:text-white border-transparent hover:border-slate-500'
                }`}
              >
                <span>DOCS</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {docsDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 rounded-2xl bg-[#0e1626] border border-slate-700/90 shadow-2xl p-2 z-50 animate-fadeIn">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1 border-b border-slate-800">
                    Multiverse Documentation
                  </div>
                  {docsLinks.map(doc => (
                    <button
                      key={doc.path}
                      onClick={() => handleNav(doc.path)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        currentPath === doc.path
                          ? 'bg-blue-600/20 text-white font-bold'
                          : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                      }`}
                    >
                      {doc.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* QA Testing Labs Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setLabsDropdownOpen(!labsDropdownOpen);
                  setDocsDropdownOpen(false);
                }}
                className={`py-1 text-xs font-black tracking-wider uppercase transition-colors border-b-2 flex items-center gap-1.5 cursor-pointer ${
                  currentPath.startsWith('/testing')
                    ? 'text-emerald-400 border-emerald-400'
                    : 'text-slate-300 hover:text-emerald-400 border-transparent hover:border-slate-500'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>QA LABS (7)</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {labsDropdownOpen && (
                <div className="absolute left-0 mt-2 w-64 rounded-2xl bg-[#0e1626] border border-slate-700/90 shadow-2xl p-2 z-50 animate-fadeIn">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1 border-b border-slate-800">
                    Deterministic Testbeds
                  </div>
                  {qaLabsLinks.map(lab => {
                    const Icon = lab.icon;
                    return (
                      <button
                        key={lab.path}
                        onClick={() => handleNav(lab.path)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition cursor-pointer ${
                          currentPath === lab.path
                            ? 'bg-emerald-600/20 text-emerald-300 font-bold border border-emerald-500/30'
                            : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{lab.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Pricing */}
            <button
              onClick={() => handleNav('/pricing')}
              className={`py-1 text-xs font-black tracking-wider uppercase transition-colors border-b-2 cursor-pointer ${
                currentPath === '/pricing'
                  ? 'text-white border-purple-500'
                  : 'text-slate-300 hover:text-white border-transparent hover:border-slate-500'
              }`}
            >
              PRICING
            </button>

            {/* Blog */}
            <button
              onClick={() => handleNav('/blog')}
              className={`py-1 text-xs font-black tracking-wider uppercase transition-colors border-b-2 cursor-pointer ${
                currentPath === '/blog'
                  ? 'text-white border-pink-500'
                  : 'text-slate-300 hover:text-white border-transparent hover:border-slate-500'
              }`}
            >
              BLOG
            </button>

            {/* Sitemap */}
            <button
              onClick={() => handleNav('/sitemap')}
              className={`py-1 text-xs font-black tracking-wider uppercase transition-colors border-b-2 cursor-pointer ${
                currentPath === '/sitemap'
                  ? 'text-emerald-400 border-emerald-500'
                  : 'text-slate-400 hover:text-white border-transparent hover:border-slate-500'
              }`}
            >
              SITEMAP
            </button>
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Quick Search Shortcut */}
            <button
              id="global-search-trigger"
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
              title="Search 29 pages and heroes (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden md:inline text-slate-400">Search</span>
              <kbd className="hidden md:inline-block font-mono text-[10px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-700 text-slate-400">
                ⌘K
              </kbd>
            </button>

            {/* ccTLD Language Selector */}
            <LocaleSelector onToast={onToast} />

            {/* Code Snippets Button */}
            <button
              id="global-view-snippets-btn"
              data-testid="view-code-snippets"
              onClick={onOpenSnippets}
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
              title="View Automation Test Code (Playwright/Cypress/Selenium)"
            >
              <Code2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Test Snippets</span>
            </button>

            {/* Run Suite Test */}
            <button
              id="global-run-suite-btn"
              data-testid="run-test-suite"
              onClick={onRunHealthCheck}
              disabled={isRunningCheck}
              className={`flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition cursor-pointer ${
                isRunningCheck
                  ? 'bg-amber-600 text-white cursor-wait animate-pulse'
                  : 'bg-gradient-to-r from-red-600 via-rose-600 to-blue-600 hover:from-red-500 hover:to-blue-500 text-white shadow-red-600/30 hover:scale-105'
              }`}
            >
              {isRunningCheck ? (
                <>
                  <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span className="hidden sm:inline">Testing...</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span className="hidden sm:inline">Run Suite</span>
                </>
              )}
            </button>

            {/* Mobile menu hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-800 space-y-3 animate-fadeIn">
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
              {mainNavLinks.map(link => (
                <button
                  key={link.path}
                  onClick={() => handleNav(link.path)}
                  className={`p-2.5 rounded-xl text-xs font-bold text-left transition cursor-pointer ${
                    currentPath === link.path
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div>
              <div className="text-[11px] font-black uppercase text-slate-400 px-1 mb-2">
                QA Testing Labs (7 Testbeds)
              </div>
              <div className="space-y-1">
                {qaLabsLinks.map(lab => (
                  <button
                    key={lab.path}
                    onClick={() => handleNav(lab.path)}
                    className="w-full text-left p-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 flex items-center gap-2"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{lab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSnippets();
                }}
                className="w-full text-left p-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 flex items-center gap-2"
              >
                <Code2 className="w-3.5 h-3.5 text-blue-400" />
                <span>View Automation Test Snippets</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
