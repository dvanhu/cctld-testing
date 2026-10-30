import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function Contact({ onAddToast }) {
  const [form, setForm] = useState({ name: '', email: '', subject: 'Support', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      if (onAddToast) onAddToast('Please fill out all required fields.', 'warning');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      if (onAddToast) onAddToast('Hero Hotline inquiry dispatched successfully!', 'success');
    }, 600);
  };

  return (
    <div id="contact-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Contact Hero Hotline & Enterprise Support" category="Company" />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <Mail className="w-3.5 h-3.5 text-blue-400" />
          <span>Multiverse Hero Hotline</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Contact the DocTunes Team
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Have an enterprise inquiry, security disclosure, or question regarding ccTLD sub-proxies? Send us a direct transmission.
        </p>
      </div>

      <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#0b101e] border border-slate-800 shadow-2xl">
        {submitted ? (
          <div className="text-center py-10 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-bold text-white">Transmission Received!</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Our Wayne Enterprises &amp; Stark Tech engineering teams will review your message within 12 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ name: '', email: '', subject: 'Support', message: '' });
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-200 hover:bg-slate-700 transition"
            >
              Send Another Transmission
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-400 font-bold mb-1.5">Agent / Operator Name *</label>
              <input
                id="contact-name"
                data-testid="contact-name"
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Tony Stark or Bruce Wayne"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1.5">Communication Email *</label>
              <input
                id="contact-email"
                data-testid="contact-email"
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="tony@starkindustries.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1.5">Subject Category</label>
              <select
                id="contact-subject"
                value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none"
              >
                <option value="Enterprise">Enterprise License &amp; Custom SLA</option>
                <option value="Support">ccTLD Testing &amp; Hreflang Assistance</option>
                <option value="Security">Security Vulnerability Disclosure</option>
                <option value="Feature">Multiverse Feature Request</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1.5">Message Transmission *</label>
              <textarea
                id="contact-message"
                data-testid="contact-message"
                rows={4}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your testing requirement or technical inquiry..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-blue-600/30"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>Dispatch Transmission</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

