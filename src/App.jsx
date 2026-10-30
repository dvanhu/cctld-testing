import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RouterProvider, useRouter } from './context/RouterContext';

// Components
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import CodeSnippetModal from './components/CodeSnippetModal';

// Pages
import Home from './pages/Home';
import Showcase from './pages/Showcase';
import Starters from './pages/Starters';
import Playground from './pages/Playground';

// Documentation Pages
import DocsOverview from './pages/docs/DocsOverview';
import DocsQuickstart from './pages/docs/DocsQuickstart';
import DocsArchitecture from './pages/docs/DocsArchitecture';
import DocsCli from './pages/docs/DocsCli';
import DocsConfiguration from './pages/docs/DocsConfiguration';
import DocsDeployment from './pages/docs/DocsDeployment';
import DocsSecurity from './pages/docs/DocsSecurity';
import ApiReference from './pages/ApiReference';

// Resources & Company Pages
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import Changelog from './pages/Changelog';
import Integrations from './pages/Integrations';
import Faq from './pages/Faq';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import SitemapPage from './pages/SitemapPage';

// QA Testing Labs Pages
import FormTesting from './pages/FormTesting';
import TableTesting from './pages/TableTesting';
import DialogTesting from './pages/DialogTesting';
import InteractionTesting from './pages/InteractionTesting';
import AuthTesting from './pages/AuthTesting';
import ApiSandboxTesting from './pages/ApiSandboxTesting';
import CctldMatrixTesting from './pages/CctldMatrixTesting';

import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Info, 
  X, 
  Play 
} from 'lucide-react';

function AppContent() {
  const { currentPath, navigate } = useRouter();
  const [isSnippetsOpen, setIsSnippetsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  // Toast notifications state
  const [toasts, setToasts] = useState([]);

  // Health check suite simulation state
  const [isHealthCheckOpen, setIsHealthCheckOpen] = useState(false);
  const [isRunningSuite, setIsRunningSuite] = useState(false);
  const [suiteResults, setSuiteResults] = useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Run full automated health check simulation
  const runAutomatedHealthCheck = () => {
    setIsHealthCheckOpen(true);
    setIsRunningSuite(true);
    setSuiteResults([]);

    const steps = [
      { name: 'Form Validation Module', desc: 'Validating async username & conditional business fields', duration: 320 },
      { name: 'Dynamic Data Grid', desc: 'Executing multi-sort, search query, and pagination slice', duration: 410 },
      { name: 'Modals & Delayed Alerts', desc: 'Asserting focus trap and explicit wait timeout handlers', duration: 350 },
      { name: 'Interactions & DragDrop', desc: 'Simulating HTML5 drag events & file dropzone stream', duration: 380 },
      { name: 'Authentication & 2FA', desc: 'Testing password hashing, account lockout & OTP sequence', duration: 420 },
      { name: 'REST API Mock Sandbox', desc: 'Verifying spoofed HTTP status codes and retry on 500 error', duration: 390 },
      { name: 'ccTLD & Hreflang Clusters', desc: 'Asserting 11 regional alternates & canonical URL parity', duration: 280 }
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < steps.length) {
        const item = steps[currentIdx];
        setSuiteResults(prev => [...prev, { ...item, status: 'passed' }]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setIsRunningSuite(false);
        try {
          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.6 }
          });
        } catch (e) {
          // ignore if canvas-confetti unavailable
        }
        addToast('All 7 Testing Suites & 29 Pages Passed! (100% Deterministic)', 'success');
      }
    }, 450);
  };

  // Determine current active page component
  const renderActiveRoute = () => {
    switch (currentPath) {
      case '/':
      case '/home':
        return (
          <Home
            onOpenSnippets={() => setIsSnippetsOpen(true)}
            onRunHealthCheck={runAutomatedHealthCheck}
            isRunningCheck={isRunningSuite}
            onAddToast={addToast}
          />
        );
      case '/showcase':
        return <Showcase onAddToast={addToast} />;
      case '/starters':
        return <Starters onAddToast={addToast} />;
      case '/playground':
        return <Playground onAddToast={addToast} />;
      
      // Documentation
      case '/docs':
        return <DocsOverview />;
      case '/docs/quickstart':
        return <DocsQuickstart onAddToast={addToast} />;
      case '/docs/architecture':
        return <DocsArchitecture />;
      case '/docs/cli':
        return <DocsCli onAddToast={addToast} />;
      case '/docs/configuration':
        return <DocsConfiguration />;
      case '/docs/deployment':
        return <DocsDeployment />;
      case '/docs/security':
        return <DocsSecurity />;
      case '/api-reference':
        return <ApiReference onAddToast={addToast} />;

      // General & Resources
      case '/pricing':
        return <Pricing onAddToast={addToast} />;
      case '/blog':
        return <Blog onAddToast={addToast} />;
      case '/changelog':
        return <Changelog />;
      case '/integrations':
        return <Integrations onAddToast={addToast} />;
      case '/faq':
        return <Faq />;
      case '/about':
        return <About />;
      case '/contact':
        return <Contact onAddToast={addToast} />;
      case '/privacy':
        return <Privacy />;
      case '/terms':
        return <Terms />;
      case '/sitemap':
        return <SitemapPage onAddToast={addToast} />;

      // QA Testing Labs
      case '/testing/forms':
      case '/forms':
        return <FormTesting onAddToast={addToast} />;
      case '/testing/tables':
      case '/tables':
        return <TableTesting onAddToast={addToast} />;
      case '/testing/dialogs':
      case '/dialogs':
        return <DialogTesting onAddToast={addToast} />;
      case '/testing/interactions':
      case '/interactions':
        return <InteractionTesting onAddToast={addToast} />;
      case '/testing/auth':
      case '/auth':
        return <AuthTesting onAddToast={addToast} />;
      case '/testing/api-sandbox':
      case '/api':
        return <ApiSandboxTesting onAddToast={addToast} />;
      case '/testing/cctld-matrix':
        return <CctldMatrixTesting onAddToast={addToast} />;

      default:
        return (
          <Home
            onOpenSnippets={() => setIsSnippetsOpen(true)}
            onRunHealthCheck={runAutomatedHealthCheck}
            isRunningCheck={isRunningSuite}
            onAddToast={addToast}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans selection:bg-red-600 selection:text-white">
      {/* Crossover Announcement Banner */}
      <AnnouncementBar />

      {/* Primary Top Navigation */}
      <Navbar
        onOpenSnippets={() => setIsSnippetsOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onRunHealthCheck={runAutomatedHealthCheck}
        isRunningCheck={isRunningSuite}
        onToast={addToast}
      />

      {/* Main Dynamic Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {renderActiveRoute()}
      </main>

      {/* Upgraded Footer */}
      <Footer onOpenSnippets={() => setIsSnippetsOpen(true)} />

      {/* Global Toast Stack */}
      <div id="toast-container" className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-xl shadow-2xl border text-xs flex items-start gap-2.5 transition-all duration-300 animate-slideUp ${
              toast.type === 'success'
                ? 'bg-emerald-950/95 border-emerald-500/40 text-emerald-200'
                : toast.type === 'error'
                ? 'bg-rose-950/95 border-rose-500/40 text-rose-200'
                : toast.type === 'warning'
                ? 'bg-amber-950/95 border-amber-500/40 text-amber-200'
                : 'bg-slate-900/95 border-slate-700 text-slate-200'
            }`}
          >
            {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
            {toast.type === 'error' && <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
            {toast.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
            {toast.type === 'info' && <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />}
            
            <div className="flex-1 font-medium">{toast.message}</div>
            
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Search Modal (Ctrl+K) */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Code Snippets Modal */}
      <CodeSnippetModal
        isOpen={isSnippetsOpen}
        onClose={() => setIsSnippetsOpen(false)}
      />

      {/* Health Check Modal */}
      {isHealthCheckOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div id="health-check-modal" className="w-full max-w-xl bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Automated Multi-Suite Verification</h3>
                  <p className="text-xs text-slate-400">Real-time simulation across all 7 testbeds &amp; 29 pages</p>
                </div>
              </div>
              <button
                onClick={() => setIsHealthCheckOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Test Execution List */}
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {suiteResults.map((res, i) => (
                <div 
                  key={i} 
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs animate-fadeIn"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-200">{res.name}</div>
                      <div className="text-[11px] text-slate-500">{res.desc}</div>
                    </div>
                  </div>
                  <span className="font-mono text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/30 text-[10px]">
                    PASSED ({res.duration}ms)
                  </span>
                </div>
              ))}

              {isRunningSuite && (
                <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-500/30 flex items-center gap-3 text-xs text-blue-300">
                  <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin shrink-0" />
                  <span>Executing next assertion step...</span>
                </div>
              )}
            </div>

            {/* Completion Status */}
            {!isRunningSuite && suiteResults.length === 7 && (
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between">
                <div>
                  <strong className="block text-emerald-200 font-bold">100% Suite Pass Rate!</strong>
                  <span>All 7 testing modules &amp; 29 static pages verified against Playwright criteria.</span>
                </div>
                <button
                  onClick={() => setIsHealthCheckOpen(false)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition cursor-pointer"
                >
                  Complete
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
