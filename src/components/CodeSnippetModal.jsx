import React, { useState } from 'react';
import { X, Copy, Check, Terminal, FileCode, CheckCircle2 } from 'lucide-react';
import { AUTOMATION_SNIPPETS } from '../data/mockData';

export default function CodeSnippetModal({ isOpen, onClose }) {
  const [selectedTool, setSelectedTool] = useState('playwright');
  const [selectedScenario, setSelectedScenario] = useState('forms');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentCode = AUTOMATION_SNIPPETS[selectedTool]?.[selectedScenario] || 
    `// Code snippet for ${selectedTool} - ${selectedScenario}\n// Selectors on this page use deterministic IDs (e.g. #username-input, #submit-form-btn)\n// Target verified for test automation.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        id="code-snippets-modal"
        className="w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
      >
        {/* Modal Header */}
        <div className="p-4 bg-slate-850 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Automation Test Snippets</h3>
              <p className="text-xs text-slate-400">Copy pre-written scripts for Playwright, Cypress, and Selenium</p>
            </div>
          </div>
          <button 
            id="close-snippets-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="p-4 bg-slate-900 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          {/* Framework Selector */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800">
            {['playwright', 'cypress', 'selenium'].map((tool) => (
              <button
                key={tool}
                id={`select-framework-${tool}`}
                onClick={() => setSelectedTool(tool)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition ${
                  selectedTool === tool
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tool}
              </button>
            ))}
          </div>

          {/* Scenario Selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-400">Scenario:</span>
            <select
              id="snippet-scenario-select"
              value={selectedScenario}
              onChange={(e) => setSelectedScenario(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500"
            >
              <option value="forms">Form Validations</option>
              <option value="tables">Dynamic Tables</option>
              <option value="dialogs">Modals & Alerts</option>
            </select>
          </div>
        </div>

        {/* Code Body */}
        <div className="p-4 overflow-y-auto flex-1 font-mono text-xs bg-[#070b14] text-slate-300 relative group">
          <button
            id="copy-snippet-code-btn"
            onClick={handleCopy}
            className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 shadow-md transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy Code</span>
              </>
            )}
          </button>
          <pre className="pr-20 overflow-x-auto leading-relaxed">{currentCode}</pre>
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Deterministic locators: tested against Chrome, Firefox, and WebKit</span>
          </div>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
