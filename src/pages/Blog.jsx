import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { BLOG_POSTS } from '../data/multiverseData';
import { BookOpen, Calendar, Clock, User, ArrowRight, Tag, X } from 'lucide-react';

export default function Blog({ onAddToast }) {
  const [selectedTag, setSelectedTag] = useState('ALL');
  const [expandedPost, setExpandedPost] = useState(null);

  const allTags = ['ALL', 'ccTLD', 'Hreflangs', 'Playwright', 'AI Agents', 'SEO'];

  const filteredPosts = BLOG_POSTS.filter(post => {
    if (selectedTag === 'ALL') return true;
    return post.tags.includes(selectedTag);
  });

  return (
    <div id="blog-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Multiverse Engineering & QA Blog 🎈" category="Resources" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <BookOpen className="w-3.5 h-3.5 text-pink-400" />
          <span>Multiverse Engineering &amp; QA Deep Dives</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          ToonTunes Engineering Blog! 🎈
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Architectural breakdowns on zero-server edge routing, automated Google hreflangs, and deterministic test suites.
        </p>

        {/* Tag Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedTag === tag
                  ? 'bg-pink-600 text-white shadow-lg shadow-pink-600/30'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.map((post, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-[#0e1424] border border-slate-800 p-6 sm:p-7 space-y-4 shadow-xl hover:border-slate-700 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((t, i) => (
                  <span key={i} className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {t}
                  </span>
                ))}
              </div>

              <h3 className="text-lg sm:text-xl font-black text-white hover:text-pink-400 transition-colors cursor-pointer" onClick={() => setExpandedPost(post)}>
                {post.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3 text-slate-500" />
                  <span>{post.author}</span>
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <button
                onClick={() => setExpandedPost(post)}
                className="text-pink-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Read</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Article Detail Modal */}
      {expandedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl bg-[#0d1424] border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <span className="text-[10px] font-mono text-pink-400 uppercase font-bold">Engineering Deep Dive</span>
                <h2 className="text-xl font-black text-white mt-1">{expandedPost.title}</h2>
                <div className="text-xs text-slate-400 mt-1">By {expandedPost.author} • {expandedPost.date}</div>
              </div>
              <button
                onClick={() => setExpandedPost(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p className="font-semibold text-slate-200 bg-slate-950 p-4 rounded-xl border border-slate-800">
                {expandedPost.excerpt}
              </p>
              <h4 className="font-black text-white text-base">Key Implementation Details</h4>
              <p>
                When building modern internationalized web applications, managing multi-regional ccTLD sub-proxies (.in, .jp, .de, .fr) requires an edge proxy that can normalize inbound request headers without incurring database roundtrips.
              </p>
              <p>
                By employing Cloudflare Workers or Next.js edge middleware, inbound hostnames are analyzed to dynamically supply the correct <code>hreflang</code> clusters and canonical URLs. This ensures Googlebot, Bingbot, and LLM crawlers parse the exact localized hierarchy seamlessly.
              </p>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-400">
                ✓ Confirmed Google Multi-regional Webmaster guidelines compliant.<br />
                ✓ 100% Deterministic locators enabled for testing.<br />
                ✓ Verified zero-server static prerender.
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setExpandedPost(null)}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

