import React from 'react';
import { Link } from 'react-router-dom';

const LegalPage = ({ title, content }) => {
  return (
    <div className="bg-background text-on-surface min-h-screen font-body antialiased">
      <nav className="bg-white/80 backdrop-blur-md w-full border-b border-zinc-200 sticky top-0 z-50">
        <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
          <Link to="/" className="text-2xl font-black text-emerald-600 tracking-tight">Habit Economy</Link>
          <div className="flex items-center gap-6">
            <Link to="/login" className="text-sm font-bold text-zinc-600 hover:text-emerald-600 transition-colors">Log In</Link>
            <Link to="/register" className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-emerald-700 transition-all active:scale-95 shadow-lg shadow-emerald-600/20">Get Started</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-16 px-6">
        <h1 className="text-4xl md:text-6xl font-black text-on-surface mb-8 tracking-tighter font-headline">{title}</h1>
        <div className="prose prose-emerald max-w-none text-zinc-600 font-medium leading-relaxed space-y-6">
          {content.map((paragraph, index) => (
            <p key={index} className="text-lg">{paragraph}</p>
          ))}
        </div>
      </main>

      <footer className="bg-zinc-50 border-t border-zinc-200 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-black text-emerald-600">Habit Economy</div>
          <div className="flex gap-8 text-sm font-bold text-zinc-400">
            <Link to="/privacy" className="hover:text-emerald-600">Privacy</Link>
            <Link to="/terms" className="hover:text-emerald-600">Terms</Link>
            <Link to="/support" className="hover:text-emerald-600">Support</Link>
          </div>
          <p className="text-zinc-400 text-sm font-medium">© 2024 Habit Economy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LegalPage;
