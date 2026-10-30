import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { Check, Sparkles } from 'lucide-react';

export default function Pricing({ onAddToast }) {
  const [billingCycle, setBillingCycle] = useState('annual');
  const [currency, setCurrency] = useState('USD');

  const currencies = {
    USD: { symbol: '$', rate: 1 },
    EUR: { symbol: '€', rate: 0.92 },
    INR: { symbol: '₹', rate: 84 }
  };

  const getPrice = (baseMonthly) => {
    if (baseMonthly === 0) return '0';
    const rate = currencies[currency].rate;
    const discounted = billingCycle === 'annual' ? baseMonthly * 0.8 : baseMonthly;
    return Math.round(discounted * rate).toLocaleString();
  };

  const plans = [
    {
      name: 'Stark Tech Free',
      badge: 'Open Source',
      price: 0,
      desc: 'Perfect for independent QA engineers, solo developers, and open-source testing.',
      features: [
        'Full access to all 29 pre-rendered static testing pages',
        'Standard XML sitemap & robots.txt generator',
        'Deterministic locators for Playwright & Cypress',
        'Danger Room Battle Arena soundboard access',
        'Community Discord & GitHub Discussions support'
      ],
      popular: false,
      cta: 'Get Started Free'
    },
    {
      name: 'Wayne Enterprises Pro',
      badge: 'Most Popular',
      price: 29,
      desc: 'Engineered for fast-paced QA automation teams running multi-regional ccTLD tests.',
      features: [
        'Everything in Stark Tech Free',
        'Dedicated sitemap-hreflang.xml cluster validation',
        'ccTLD & Sub-Proxy live latency simulation',
        'Automated health check test suite runner with CI webhooks',
        'Priority email support with 12-hour SLA response',
        'Unlimited API schema sandbox mock requests'
      ],
      popular: true,
      cta: 'Upgrade to Pro'
    },
    {
      name: 'Multiverse Enterprise',
      badge: 'Custom SLA',
      price: 99,
      desc: 'Dedicated enterprise infrastructure with high-availability edge delivery.',
      features: [
        'Everything in Wayne Enterprises Pro',
        'Custom ccTLD domain binding & white-label headers',
        '99.99% Edge uptime SLA guarantee',
        'Dedicated solutions engineer & onboarding session',
        'SOC2 compliance reporting & penetration test logs',
        'Custom Playwright/Selenium test suite generator'
      ],
      popular: false,
      cta: 'Contact Enterprise Sales'
    }
  ];

  return (
    <div id="pricing-page" className="space-y-8 animate-fadeIn">
      <Breadcrumbs title="Hero Membership & Armor Plans 🛡️" category="Plans & Pricing" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 font-black text-xs shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Multiverse Hero Membership &amp; Armor Tiers</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          Hero Membership &amp; Armor Plans 🛡️
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Transparent, zero-surprise pricing for developers, QA automation teams, and multi-regional enterprises.
        </p>

        {/* Currency & Billing Cycle Toggles */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          {/* Billing Cycle */}
          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                billingCycle === 'monthly' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition cursor-pointer ${
                billingCycle === 'annual' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual (Save 20%)</span>
              <span className="text-[10px] bg-amber-400 text-black px-1.5 py-0.2 rounded font-black">SAVE</span>
            </button>
          </div>

          {/* Currency Selector */}
          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-mono">
            {Object.keys(currencies).map(cur => (
              <button
                key={cur}
                onClick={() => setCurrency(cur)}
                className={`px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${
                  currency === cur ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, idx) => {
          const sym = currencies[currency].symbol;
          const displayPrice = getPrice(plan.price);
          return (
            <div
              key={idx}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                plan.popular
                  ? 'bg-gradient-to-b from-blue-950/40 via-slate-900 to-[#0e1628] border-2 border-blue-500 shadow-2xl shadow-blue-500/10 scale-105'
                  : 'bg-slate-900/90 border border-slate-800 shadow-xl hover:border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-blue-600 text-white font-black text-[10px] uppercase tracking-wider shadow-md">
                  Most Popular Choice
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                    {plan.badge}
                  </span>
                  {plan.popular && <Sparkles className="w-4 h-4 text-amber-400" />}
                </div>

                <h3 className="text-xl font-black text-white">{plan.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{plan.desc}</p>

                <div className="pt-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-black text-white">
                      {sym}{displayPrice}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">
                      /{billingCycle === 'annual' ? 'mo (billed yearly)' : 'mo'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-2.5">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Included Features:
                  </span>
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => onAddToast && onAddToast(`Selected ${plan.name} plan! Checkout sequence initialized.`, 'success')}
                  className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer shadow-md ${
                    plan.popular
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
