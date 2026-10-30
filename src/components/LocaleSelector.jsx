import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { Globe, Check, ChevronDown, ExternalLink } from 'lucide-react';

export default function LocaleSelector({ onToast }) {
  const { activeLocale, setActiveLocale, locales, currentPath } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (locale) => {
    setActiveLocale(locale);
    setIsOpen(false);
    if (onToast) {
      onToast(
        `ccTLD Sub-Proxy active: ${locale.name} (${locale.code}) → https://${locale.domain}${currentPath}`,
        'info'
      );
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        id="cctld-locale-selector"
        data-testid="cctld-locale-selector"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 border border-slate-700/80 transition cursor-pointer shadow-xs"
        title="Select ccTLD & Hreflang Regional Locale"
      >
        <span className="text-sm">{activeLocale.flag}</span>
        <span className="font-mono text-[11px] uppercase text-blue-400 font-bold">{activeLocale.code}</span>
        <ChevronDown className="w-3 h-3 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#0e1626] border border-slate-700/90 shadow-2xl p-2 z-50 animate-fadeIn">
          <div className="px-3 py-2 border-b border-slate-800/80 mb-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Globe className="w-4 h-4 text-blue-400" />
              <span>ccTLD &amp; Hreflang Locales</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Simulates sub-proxy reverse routing &amp; localized alternate URLs
            </p>
          </div>

          <div className="max-h-64 overflow-y-auto space-y-0.5 p-1">
            {locales.map((loc) => {
              const isSelected = loc.code === activeLocale.code;
              return (
                <button
                  key={loc.code}
                  onClick={() => handleSelect(loc)}
                  className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600/20 text-white font-bold border border-blue-500/30'
                      : 'text-slate-300 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{loc.flag}</span>
                    <div>
                      <div className="font-semibold">{loc.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {loc.domain}
                      </div>
                    </div>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-blue-400" />}
                </button>
              );
            })}
          </div>

          <div className="pt-2 mt-1 border-t border-slate-800/80 px-2 flex items-center justify-between text-[10px] text-slate-400">
            <span>Canonical: <code className="text-blue-400">{activeLocale.domain}</code></span>
            <span className="font-bold text-emerald-400">11 Hreflangs</span>
          </div>
        </div>
      )}
    </div>
  );
}

