import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Settings = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [isPushSync, setIsPushSync] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData) {
      navigate('/login');
    } else {
      setUser(userData);
    }
  }, [navigate]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const handleEditProfile = () => {
    navigate('/profile');
  };

  const handleDestroyData = () => {
    if (window.confirm('CRITICAL: This will permanently erase all neural progress and HabitCoins. Proceed with termination?')) {
      localStorage.clear();
      navigate('/register');
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafb] dark:bg-slate-950 transition-colors duration-300">
      {/* SideNavBar */}
      <aside className="hidden md:flex flex-col h-screen w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 fixed left-0 top-0 py-6 px-4 z-50">
        <div className="flex items-center gap-2 mb-10 px-2">
          <span className="material-symbols-outlined text-emerald-600 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          <div>
            <h1 className="text-xl font-bold font-headline text-emerald-600 tracking-tight leading-none">Habit Economy</h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-semibold mt-1">Precision Protocol</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm">Dashboard</span>
          </Link>
          <Link to="/community" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined">group</span>
            <span className="text-sm">Community Hub</span>
          </Link>
          <Link to="/marketplace" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined">storefront</span>
            <span className="text-sm">Marketplace</span>
          </Link>
          <Link to="/leaderboard" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined">leaderboard</span>
            <span className="text-sm">Global Rankings</span>
          </Link>
          <Link to="/settings" className="flex items-center gap-3 px-4 py-3 text-emerald-700 dark:text-emerald-400 font-bold border-r-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>settings</span>
            <span className="text-sm">Settings</span>
          </Link>
        </nav>
      </aside>

      <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
        <header className="w-full h-16 sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 flex items-center px-8">
          <h2 className="text-xl font-black font-headline text-slate-900 dark:text-white">System Settings</h2>
        </header>

        <div className="p-8 max-w-4xl mx-auto w-full space-y-12 flex-grow">
          <section className="space-y-6">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Account Configuration</h3>
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="p-6 flex items-center justify-between border-b border-slate-50 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  {user?.avatar ? (
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0">
                      <img className="w-full h-full object-cover" src={user.avatar} alt="avatar" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                      <span className="material-symbols-outlined">person</span>
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{user?.name || 'Practitioner'}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email || 'neural-link@habit.economy'}</p>
                  </div>
                </div>
                <button onClick={handleEditProfile} className="text-xs font-black text-emerald-600 hover:text-emerald-500 uppercase tracking-tighter hover:underline">Edit Profile</button>
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">Experience Tier</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Level {user?.level || 1} Neural Architect</p>
                </div>
                <Link to="/pricing" className="text-xs font-black text-emerald-600 hover:text-emerald-500 uppercase tracking-tighter hover:underline">Upgrade Protocol</Link>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Neural Interface</h3>
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-slate-50 dark:divide-slate-800">
              <div className="p-6 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">Dark Mode Architecture</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Optimize for low-light clinical environments</p>
                </div>
                <div 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`w-12 h-6 rounded-full relative p-1 cursor-pointer transition-colors duration-300 ${isDarkMode ? 'bg-emerald-500' : 'bg-slate-200'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </div>
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">Push Synchronizations</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Receive real-time habit verification alerts</p>
                </div>
                <div 
                  onClick={() => setIsPushSync(!isPushSync)}
                  className={`w-12 h-6 rounded-full relative p-1 cursor-pointer transition-colors duration-300 ${isPushSync ? 'bg-emerald-500' : 'bg-slate-200'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${isPushSync ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest text-red-500">Danger Zone</h3>
            <div className="bg-red-50/50 dark:bg-red-950/20 rounded-3xl border border-red-100 dark:border-red-900/30 p-6 flex items-center justify-between">
              <div>
                <p className="font-bold text-red-900 dark:text-red-400">Terminate Protocol</p>
                <p className="text-xs text-red-500/70 dark:text-red-500/50">Permanently delete all neural data and HabitCoins</p>
              </div>
              <button onClick={handleDestroyData} className="px-6 py-2.5 bg-red-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all active:scale-95 shadow-lg shadow-red-600/20">Destroy Data</button>
            </div>
          </section>
        </div>

        <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-12 px-8 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="text-lg font-black text-slate-900 dark:text-white tracking-tight font-headline">Habit Economy</span>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">© 2024 PRECISION GROWTH PROTOCOL</p>
            </div>
            <div className="flex flex-wrap justify-center gap-8 font-black uppercase tracking-widest text-[10px]">
              <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/privacy">Privacy</Link>
              <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/terms">Terms</Link>
              <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/cookies">Cookies</Link>
              <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/support">Support</Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Settings;
