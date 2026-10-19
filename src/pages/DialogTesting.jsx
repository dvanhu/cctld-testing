import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { 
  Bell, 
  MessageSquare, 
  Layers, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Info, 
  X,
  ExternalLink
} from 'lucide-react';

export default function DialogTesting({ onAddToast }) {
  // Native Dialog Result States
  const [confirmResult, setConfirmResult] = useState('No action yet');
  const [promptResult, setPromptResult] = useState('No action yet');

  // Modal States
  const [isBasicModalOpen, setIsBasicModalOpen] = useState(false);
  const [isModalOneOpen, setIsModalOneOpen] = useState(false);
  const [isModalTwoOpen, setIsModalTwoOpen] = useState(false);

  // Delayed Popup States
  const [delayedCountdown, setDelayedCountdown] = useState(null);
  const [isDelayedModalOpen, setIsDelayedModalOpen] = useState(false);

  // Escape key handler for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsBasicModalOpen(false);
        setIsModalOneOpen(false);
        setIsModalTwoOpen(false);
        setIsDelayedModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Delayed Modal Countdown Effect
  useEffect(() => {
    if (delayedCountdown === null) return;
    if (delayedCountdown > 0) {
      const timer = setTimeout(() => {
        setDelayedCountdown(c => c - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (delayedCountdown === 0) {
      setIsDelayedModalOpen(true);
      setDelayedCountdown(null);
    }
  }, [delayedCountdown]);

  // Native Alert Handlers
  const triggerNativeAlert = () => {
    window.alert('QA Alert: Automation verification alert triggered!');
  };

  const triggerNativeConfirm = () => {
    const res = window.confirm('Proceed with this automated QA action?');
    setConfirmResult(res ? 'User confirmed: OK' : 'User cancelled: Cancel');
  };

  const triggerNativePrompt = () => {
    const res = window.prompt('Enter automation verification key:', 'QA-TEST-2026');
    setPromptResult(res !== null ? `Submitted: "${res}"` : 'Prompt dismissed');
  };

  const startDelayedPopup = (seconds = 3) => {
    setDelayedCountdown(seconds);
  };

  return (
    <div id="dialogs-page" className="animate-fadeIn">
      <PageHeader
        pageId="dialogs"
        title="Modals, Alerts, Toasts & Delayed Popups"
        subtitle="Practice testing browser native dialog events (alert, confirm, prompt), accessible custom modals, nested dialog stacks, and async delayed popups."
        badge="Dialogs & Overlays Lab"
        locatorCount="14+"
        testScenarios={[
          'Intercept window.alert, window.confirm, and window.prompt events',
          'Test explicit wait handling on 3-second delayed popup modal (#delayed-popup-modal)',
          'Verify Escape key and backdrop clicks dismiss open modals',
          'Trigger and assert toast notifications across different severity levels'
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Section 1: Browser Native Dialogs */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Bell className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-sm font-bold text-white">1. Native Browser Dialogs</h2>
              <p className="text-xs text-slate-400">Triggers window.alert, confirm, and prompt</p>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Automating native browser alerts requires specific handling in test frameworks (e.g. <code className="text-blue-400">page.on('dialog')</code> in Playwright or <code className="text-blue-400">cy.on('window:confirm')</code> in Cypress).
          </p>

          <div className="space-y-3 pt-2">
            <div>
              <button
                id="trigger-js-alert"
                data-testid="trigger-js-alert"
                onClick={triggerNativeAlert}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center justify-center gap-2"
              >
                <span>Trigger window.alert()</span>
              </button>
            </div>

            <div>
              <button
                id="trigger-js-confirm"
                data-testid="trigger-js-confirm"
                onClick={triggerNativeConfirm}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center justify-center gap-2"
              >
                <span>Trigger window.confirm()</span>
              </button>
              <div className="mt-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs flex items-center justify-between">
                <span className="text-slate-500">Confirm Output:</span>
                <span id="confirm-result-display" data-testid="confirm-result" className="font-mono font-semibold text-emerald-400">
                  {confirmResult}
                </span>
              </div>
            </div>

            <div>
              <button
                id="trigger-js-prompt"
                data-testid="trigger-js-prompt"
                onClick={triggerNativePrompt}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center justify-center gap-2"
              >
                <span>Trigger window.prompt()</span>
              </button>
              <div className="mt-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs flex items-center justify-between">
                <span className="text-slate-500">Prompt Output:</span>
                <span id="prompt-result-display" data-testid="prompt-result" className="font-mono font-semibold text-blue-400">
                  {promptResult}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Delayed Popup (Testing Explicit Waits) */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Clock className="w-5 h-5 text-indigo-400" />
            <div>
              <h2 className="text-sm font-bold text-white">2. Delayed Popup (Wait Condition)</h2>
              <p className="text-xs text-slate-400">Ideal for practicing explicit wait automation</p>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Clicking below will start a countdown before displaying an asynchronous modal dialog. Test suites must wait for the modal locator to appear.
          </p>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center space-y-3">
            {delayedCountdown !== null ? (
              <div className="text-center py-2">
                <div id="delayed-popup-countdown" className="text-3xl font-black text-blue-400 animate-pulse">
                  {delayedCountdown}s
                </div>
                <div className="text-xs text-slate-400 mt-1">Modal will appear in {delayedCountdown} seconds...</div>
              </div>
            ) : (
              <div className="text-xs text-slate-500">Ready to trigger delay simulation</div>
            )}

            <div className="flex items-center gap-2 w-full">
              <button
                id="delayed-popup-btn"
                data-testid="trigger-delayed-popup"
                onClick={() => startDelayedPopup(3)}
                disabled={delayedCountdown !== null}
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-900/50 text-white transition flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20"
              >
                <Clock className="w-4 h-4" />
                <span>Trigger 3s Delayed Modal</span>
              </button>

              <button
                id="delayed-popup-5s-btn"
                onClick={() => startDelayedPopup(5)}
                disabled={delayedCountdown !== null}
                className="py-2.5 px-3 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 border border-slate-700 transition"
                title="5 second delay"
              >
                5s
              </button>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 bg-slate-950 p-3 rounded-lg border border-slate-800">
            <strong>Automation Locator:</strong> <code className="text-indigo-400">#delayed-modal-content</code> (assert visibility after trigger).
          </div>
        </div>

        {/* Section 3: Accessible Custom Modals & Stacks */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <MessageSquare className="w-5 h-5 text-blue-400" />
            <div>
              <h2 className="text-sm font-bold text-white">3. Custom Modal & Nested Dialogs</h2>
              <p className="text-xs text-slate-400">Testing backdrop dismiss, ESC key, and dialog stacks</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              id="open-accessible-modal-btn"
              data-testid="open-standard-modal"
              onClick={() => setIsBasicModalOpen(true)}
              className="py-3 px-4 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20 transition flex items-center justify-center gap-2"
            >
              <span>Standard Modal</span>
            </button>

            <button
              id="open-nested-modal-1-btn"
              data-testid="open-nested-modal"
              onClick={() => setIsModalOneOpen(true)}
              className="py-3 px-4 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/20 transition flex items-center justify-center gap-2"
            >
              <span>Nested Modal Flow</span>
            </button>
          </div>
        </div>

        {/* Section 4: Toast Notifications Generator */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Layers className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 className="text-sm font-bold text-white">4. Toast Alerts Generator</h2>
              <p className="text-xs text-slate-400">Spawn transient floating toasts</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            <button
              id="toast-success-btn"
              data-testid="toast-success-btn"
              onClick={() => onAddToast('Action completed successfully!', 'success')}
              className="p-2.5 rounded-xl text-xs font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-900/50 transition flex flex-col items-center gap-1"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Success</span>
            </button>

            <button
              id="toast-error-btn"
              data-testid="toast-error-btn"
              onClick={() => onAddToast('Error: Failed to process test record', 'error')}
              className="p-2.5 rounded-xl text-xs font-semibold bg-rose-950/60 text-rose-300 border border-rose-500/30 hover:bg-rose-900/50 transition flex flex-col items-center gap-1"
            >
              <XCircle className="w-4 h-4 text-rose-400" />
              <span>Error</span>
            </button>

            <button
              id="toast-warning-btn"
              data-testid="toast-warning-btn"
              onClick={() => onAddToast('Warning: High latency detected in API response', 'warning')}
              className="p-2.5 rounded-xl text-xs font-semibold bg-amber-950/60 text-amber-300 border border-amber-500/30 hover:bg-amber-900/50 transition flex flex-col items-center gap-1"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Warning</span>
            </button>

            <button
              id="toast-info-btn"
              data-testid="toast-info-btn"
              onClick={() => onAddToast('Info: New test run scheduled in queue', 'info')}
              className="p-2.5 rounded-xl text-xs font-semibold bg-blue-950/60 text-blue-300 border border-blue-500/30 hover:bg-blue-900/50 transition flex flex-col items-center gap-1"
            >
              <Info className="w-4 h-4 text-blue-400" />
              <span>Info</span>
            </button>
          </div>
        </div>

      </div>

      {/* Standard Accessible Modal */}
      {isBasicModalOpen && (
        <div 
          id="accessible-modal-backdrop" 
          onClick={() => setIsBasicModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
        >
          <div 
            id="accessible-modal-container"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl relative"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 id="modal-heading" className="text-base font-bold text-white">Accessible Modal Dialog</h3>
              <button
                id="close-accessible-modal-btn"
                data-testid="close-modal-btn"
                onClick={() => setIsBasicModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-300 mt-4 leading-relaxed">
              This dialog implements accessible modal behaviors: focus is constrained, pressing <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[10px]">ESC</kbd> closes it, and clicking outside on the backdrop closes it.
            </p>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                id="modal-cancel-btn"
                onClick={() => setIsBasicModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
              >
                Cancel
              </button>
              <button
                id="modal-confirm-btn"
                onClick={() => {
                  setIsBasicModalOpen(false);
                  if (onAddToast) onAddToast('Modal action confirmed!', 'success');
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition"
              >
                Confirm Action
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delayed Modal Dialog */}
      {isDelayedModalOpen && (
        <div 
          id="delayed-modal-backdrop"
          onClick={() => setIsDelayedModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
        >
          <div 
            id="delayed-modal-content"
            data-testid="delayed-modal"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-indigo-950/90 border border-indigo-500/50 rounded-2xl p-6 shadow-2xl"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-600/30 text-indigo-400 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 id="delayed-modal-title" className="text-base font-bold text-white">Delayed Modal Successfully Rendered</h3>
            <p className="text-xs text-indigo-200/90 mt-2 leading-relaxed">
              Target acquired! This element appeared asynchronously after the specified delay. Automation frameworks using explicit waits can safely assert this container.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                id="close-delayed-modal-btn"
                data-testid="close-delayed-modal-btn"
                onClick={() => setIsDelayedModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition"
              >
                Close Delayed Modal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Nested Modal Flow */}
      {isModalOneOpen && (
        <div 
          id="nested-modal-1-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div id="nested-modal-1-content" className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl">
            <h3 className="text-base font-bold text-white">Modal Level 1</h3>
            <p className="text-xs text-slate-300 mt-2">
              This is the first modal in the stack. Click below to spawn Modal Level 2 on top of this.
            </p>
            <div className="mt-6 flex items-center justify-between">
              <button
                id="close-nested-modal-1-btn"
                onClick={() => setIsModalOneOpen(false)}
                className="px-4 py-2 rounded-xl text-xs bg-slate-800 text-slate-300"
              >
                Close Level 1
              </button>
              <button
                id="open-nested-modal-2-btn"
                data-testid="open-nested-level-2"
                onClick={() => setIsModalTwoOpen(true)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-purple-600 text-white hover:bg-purple-500"
              >
                Open Modal Level 2 →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Nested Modal 2 */}
      {isModalTwoOpen && (
        <div 
          id="nested-modal-2-backdrop"
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <div id="nested-modal-2-content" className="w-full max-w-sm bg-purple-950 border border-purple-500/50 rounded-2xl p-6 shadow-2xl">
            <h3 className="text-base font-bold text-purple-200">Modal Level 2 (Top Stack)</h3>
            <p className="text-xs text-purple-300/80 mt-2">
              Deepest modal dialog in DOM tree. Verify z-index and click propagation.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                id="close-nested-modal-2-btn"
                onClick={() => setIsModalTwoOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white"
              >
                Close Level 2
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
