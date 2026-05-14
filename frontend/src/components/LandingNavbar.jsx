import { Link, useLocation } from 'react-router-dom';

const LandingNavbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navLinks = [
    { to: '/', label: 'Features' },
    { to: '/pricing', label: 'Pricing' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-slate-900 flex items-center gap-2 font-headline">
          <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
          Habit Economy
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={
                currentPath === link.to
                  ? 'text-emerald-600 font-semibold border-b-2 border-emerald-500 pb-1 font-manrope text-sm tracking-tight'
                  : 'text-slate-600 hover:text-emerald-500 transition-colors font-manrope text-sm font-medium tracking-tight'
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-slate-600 hover:text-emerald-500 font-medium text-sm transition-colors">Login</Link>
          <Link to="/register" className="bg-emerald-500 text-white px-5 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition-all active:scale-95 duration-150 shadow-sm shadow-emerald-500/20">Get Started</Link>
        </div>
      </div>
    </nav>
  );
};

export default LandingNavbar;
