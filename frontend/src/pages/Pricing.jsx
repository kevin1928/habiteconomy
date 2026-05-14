import React from 'react';
import { Link } from 'react-router-dom';
import LandingNavbar from '../components/LandingNavbar';
import LandingFooter from '../components/LandingFooter';

const Pricing = () => {
  return (
    <div className="bg-surface text-on-background font-body min-h-screen">
      {/* Top Navigation */}
      <LandingNavbar />

      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <header className="max-w-7xl mx-auto px-6 mb-20 text-center">
          <span className="text-emerald-600 font-headline font-bold text-xs uppercase tracking-[0.2em] mb-4 block">Investment in Self</span>
          <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-on-surface tracking-tight mb-6">Scalable Personal Growth.</h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 leading-relaxed">Choose a plan that fits your ambition. From individual streaks to corporate wellness ecosystems.</p>
        </header>

        {/* Pricing Grid */}
        <section className="max-w-7xl mx-auto px-6 mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Free */}
            <div className="bg-white p-8 rounded-xl flex flex-col transition-all hover:-translate-y-1 shadow-sm border border-slate-100">
              <div className="mb-8">
                <h3 className="text-on-surface font-headline font-bold text-xl mb-2">Free</h3>
                <p className="text-slate-500 text-sm mb-6">Perfect for building your first momentum.</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-headline font-extrabold text-on-surface">$0</span>
                  <span className="text-slate-500 text-sm">/mo</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-sm text-slate-600">✓ Essential habit tracking</li>
                <li className="flex items-center gap-3 text-sm text-slate-600">✓ 5 active habits</li>
                <li className="flex items-center gap-3 text-sm text-slate-600">✓ Basic rewards catalog</li>
              </ul>
              <Link to="/register" className="w-full py-4 rounded-lg font-headline font-bold text-sm bg-white border border-slate-200 text-on-surface hover:bg-slate-50 transition-colors flex items-center justify-center">Start Building</Link>
            </div>

            {/* Pro */}
            <div className="relative bg-white p-8 rounded-xl flex flex-col shadow-xl ring-2 ring-emerald-500 transition-all hover:-translate-y-1">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-[10px] font-headline font-bold uppercase tracking-widest">Most Popular</div>
              <div className="mb-8">
                <h3 className="text-on-surface font-headline font-bold text-xl mb-2">Pro</h3>
                <p className="text-slate-500 text-sm mb-6">For high-performers seeking the edge.</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-headline font-extrabold text-on-surface">$12</span>
                  <span className="text-slate-500 text-sm">/mo</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-sm text-on-surface font-semibold">★ Unlimited active habits</li>
                <li className="flex items-center gap-3 text-sm text-on-surface font-semibold">★ Advanced XP multipliers</li>
                <li className="flex items-center gap-3 text-sm text-on-surface font-semibold">★ Custom premium themes</li>
                <li className="flex items-center gap-3 text-sm text-on-surface font-semibold">★ Weekly performance audits</li>
              </ul>
              <Link to="/register" className="w-full py-4 rounded-lg font-headline font-bold text-sm bg-emerald-500 text-white shadow-lg hover:brightness-105 transition-all flex items-center justify-center">Go Pro Now</Link>
            </div>

            {/* Enterprise */}
            <div className="bg-white p-8 rounded-xl flex flex-col transition-all hover:-translate-y-1 shadow-sm border border-slate-100">
              <div className="mb-8">
                <h3 className="text-on-surface font-headline font-bold text-xl mb-2">Enterprise</h3>
                <p className="text-slate-500 text-sm mb-6">Protocol-grade habit architecture.</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-headline font-extrabold text-on-surface">Custom</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-sm text-slate-600">■ Team management dashboard</li>
                <li className="flex items-center gap-3 text-sm text-slate-600">■ Advanced predictive analytics</li>
                <li className="flex items-center gap-3 text-sm text-slate-600">■ Full REST API & Webhooks</li>
              </ul>
              <Link to="/support" className="w-full py-4 rounded-lg font-headline font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center justify-center">Contact Sales</Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
};

export default Pricing;
