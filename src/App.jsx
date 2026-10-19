import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import CodeSnippetModal from './components/CodeSnippetModal';

// Pages
import Dashboard from './pages/Dashboard';
import FormTesting from './pages/FormTesting';
import TableTesting from './pages/TableTesting';
import DialogTesting from './pages/DialogTesting';
import InteractionTesting from './pages/InteractionTesting';
import AuthTesting from './pages/AuthTesting';
import ApiSandboxTesting from './pages/ApiSandboxTesting';

import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Info, 
  X, 
  ShieldCheck, 
  Play, 
  Terminal, 
  Check 
} from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [isSnippetsOpen, setIsSnippetsOpen] = useState(false);
  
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
    }, 4000);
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
      { name: 'Form Validation Module', desc: 'Validating async username & conditional business fields', duration: 400 },
      { name: 'Dynamic Data Grid', desc: 'Executing multi-sort, search query, and pagination slice', duration: 550 },
      { name: 'Modals & Delayed Alerts', desc: 'Asserting focus trap and explicit wait timeout handlers', duration: 500 },
      { name: 'Interactions & DragDrop', desc: 'Simulating HTML5 drag events & file dropzone stream', duration: 450 },
      { name: 'Authentication & 2FA', desc: 'Testing password hashing, account lockout & OTP sequence', duration: 600 },
      { name: 'REST API Mock Sandbox', desc: 'Verifying spoofed HTTP status codes and retry on 500 error', duration: 500 },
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
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          // ignore confetti if unsupported
        }
        addToast('All 6 Test Suites Passed Successfully! (100% Deterministic)', 'success');
      }
    }, 550);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenSnippets={() => setIsSnippetsOpen(true)}
        onRunHealthCheck={runAutomatedHealthCheck}
        isRunningCheck={isRunningSuite}
      />

      {/* Main Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activePage === 'dashboard' && (
          <Dashboard 
            setActivePage={setActivePage} 
            onOpenSnippets={() => setIsSnippetsOpen(true)}
            onRunHealthCheck={runAutomatedHealthCheck}
          />
        )}
        {activePage === 'forms' && <FormTesting onAddToast={addToast} />}
        {activePage === 'tables' && <TableTesting onAddToast={addToast} />}
        {activePage === 'dialogs' && <DialogTesting onAddToast={addToast} />}
        {activePage === 'interactions' && <InteractionTesting onAddToast={addToast} />}
        {activePage === 'auth' && <AuthTesting onAddToast={addToast} />}
        {activePage === 'api' && <ApiSandboxTesting onAddToast={addToast} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#090e1a] py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-blue-600/30 text-blue-400 flex items-center justify-center">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold text-slate-300">TestArena QA Hub</span>
            <span>• 7 Standard Testing Lab Pages</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <button onClick={() => setIsSnippetsOpen(true)} className="hover:text-blue-400 transition">
              Automation Snippets
            </button>
            <button onClick={() => setActivePage('dashboard')} className="hover:text-blue-400 transition">
              Suite Overview
            </button>
            <span className="font-mono text-[11px] text-slate-500">All DOM Locators Deterministic</span>
          </div>
        </div>
      </footer>

      {/* Global Toast Stack */}
      <div id="toast-container" className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-xl shadow-2xl border text-xs flex items-start gap-2.5 transition-all duration-300 animate-slideUp ${
              toast.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
                : toast.type === 'error'
                ? 'bg-rose-950/90 border-rose-500/40 text-rose-200'
                : toast.type === 'warning'
                ? 'bg-amber-950/90 border-amber-500/40 text-amber-200'
                : 'bg-slate-900/90 border-slate-700 text-slate-200'
            }`}
          >
            {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
            {toast.type === 'error' && <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
            {toast.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
            {toast.type === 'info' && <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />}
            
            <div className="flex-1 font-medium">{toast.message}</div>
            
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Code Snippets Modal */}
      <CodeSnippetModal
        isOpen={isSnippetsOpen}
        onClose={() => setIsSnippetsOpen(false)}
      />

      {/* Suite Health Check Modal */}
      {isHealthCheckOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div id="health-check-modal" className="w-full max-w-xl bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Automated Suite Execution</h3>
                  <p className="text-xs text-slate-400">Real-time simulation across all 6 testbeds</p>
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
            <div className="space-y-3">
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
                  <span>Executing next automation assertion step...</span>
                </div>
              )}
            </div>

            {/* Completion Status */}
            {!isRunningSuite && suiteResults.length === 6 && (
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between">
                <div>
                  <strong className="block text-emerald-200 font-bold">100% Suite Pass Rate!</strong>
                  <span>All 6 testing modules verified against Playwright & Cypress criteria.</span>
                </div>
                <button
                  onClick={() => setIsHealthCheckOpen(false)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
