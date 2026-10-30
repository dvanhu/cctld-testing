import React from 'react';
import { useRouter } from '../context/RouterContext';
import { ChevronRight, Home, Share2, Check } from 'lucide-react';

export default function Breadcrumbs({ title, category }) {
  const { navigate, activeLocale, currentPath } = useRouter();
  const [copied, setCopied] = React.useState(false);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `https://${activeLocale.domain}${currentPath}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-slate-400 mb-8 pb-4 border-b border-slate-800/80">
      <nav className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none" aria-label="Breadcrumb">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <Home className="w-3.5 h-3.5 text-blue-400" />
          <span>Multiverse Hub</span>
        </button>

        {category && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span className="text-slate-400 font-medium">{category}</span>
          </>
        )}

        <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
        <span className="text-white font-bold truncate max-w-xs sm:max-w-md">{title}</span>
      </nav>

      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/60">
          Locale: {activeLocale.code}
        </span>
        <button
          onClick={handleCopyLink}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
          title="Copy canonical page URL"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Share2 className="w-3 h-3 text-slate-400" />}
          <span>{copied ? 'Copied URL!' : 'Share'}</span>
        </button>
      </div>
    </div>
  );
}

