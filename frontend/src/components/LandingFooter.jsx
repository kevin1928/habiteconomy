import { Link } from 'react-router-dom';

const LandingFooter = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-lg font-black text-slate-900 tracking-tight font-headline">Habit Economy</span>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">© 2024 PRECISION GROWTH PROTOCOL</p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 font-black uppercase tracking-widest text-[10px]">
          <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/privacy">Privacy</Link>
          <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/terms">Terms</Link>
          <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/cookies">Cookies</Link>
          <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/support">Support</Link>
          <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/case-studies">Case Studies</Link>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
