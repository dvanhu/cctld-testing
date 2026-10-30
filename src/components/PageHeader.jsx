import React from 'react';
import { Target, CheckCircle } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';

export default function PageHeader({ 
  pageId, 
  title, 
  subtitle, 
  badge, 
  locatorCount, 
  testScenarios = [] 
}) {
  return (
    <div className="space-y-4">
      <Breadcrumbs title={title} category="QA Testing Labs" />

      <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800/80 to-slate-900 border border-slate-700/60 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30">
                {badge || 'Test Arena'}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-indigo-400" />
                <span>{locatorCount || '10+'} Test Locators</span>
              </span>
            </div>

            <h1 id={`${pageId}-title`} className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {title}
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              {subtitle}
            </p>
          </div>

          {testScenarios.length > 0 && (
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-xs max-w-md">
              <div className="font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Key QA Objectives</span>
              </div>
              <ul className="space-y-1 text-slate-400">
                {testScenarios.map((scen, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-blue-400">•</span>
                    <span>{scen}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
