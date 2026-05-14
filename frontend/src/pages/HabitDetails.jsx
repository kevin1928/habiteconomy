import React from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const HabitDetails = () => {
  const { id } = useParams();
  const [habit, setHabit] = React.useState(null);
  const [user, setUser] = React.useState(JSON.parse(localStorage.getItem('user')));
  const [loading, setLoading] = React.useState(true);
  
  // Improved heatmap logic based on actual completed dates
  const getHeatmap = () => {
    const data = Array(52 * 7).fill(0);
    if (!habit || !habit.completedDates) return data;
    const today = new Date();
    habit.completedDates.forEach(dateStr => {
      const date = new Date(dateStr);
      const diffTime = Math.abs(today - date);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      const index = (52 * 7 - 1) - diffDays;
      if (index >= 0 && index < data.length) {
        data[index] = 4; // Max intensity for completion
      }
    });
    return data;
  };

  if (loading) return <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
  </div>;

  const heatmap = getHeatmap();

  return (
    <div className="bg-[#f8fafb] dark:bg-slate-950 font-body text-slate-900 dark:text-white min-h-screen flex transition-colors duration-300">
      {/* SideNavBar */}
      <aside className="hidden md:flex flex-col h-screen w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 fixed left-0 top-0 py-6 px-4 z-50 transition-all">
        <div className="flex items-center gap-2 mb-10 px-2">
          <span className="material-symbols-outlined text-emerald-600 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          <div>
            <h1 className="text-xl font-bold font-headline text-emerald-600 tracking-tight leading-none">Habit Economy</h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-semibold mt-1">Precision Protocol</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-emerald-700 dark:text-emerald-400 font-bold border-r-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 transition-all duration-150">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm">Dashboard</span>
          </Link>
          <Link to="/analytics" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150">
            <span className="material-symbols-outlined">query_stats</span>
            <span className="text-sm">Deep Analytics</span>
          </Link>
          <Link to="/community" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150">
            <span className="material-symbols-outlined">group</span>
            <span className="text-sm">Community Hub</span>
          </Link>
          <Link to="/marketplace" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150">
            <span className="material-symbols-outlined">storefront</span>
            <span className="text-sm">Marketplace</span>
          </Link>
          <Link to="/leaderboard" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150">
            <span className="material-symbols-outlined">leaderboard</span>
            <span className="text-sm">Global Rankings</span>
          </Link>
        </nav>
        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
           <Link to="/dashboard" className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Hub
          </Link>
        </div>
      </aside>

      <main className="flex-1 md:ml-64 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="w-full h-16 sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 flex justify-between items-center px-8">
          <div className="flex items-center gap-4">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Detail Analysis</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 rounded-full border border-emerald-100/50 dark:border-emerald-500/20">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-sm">monetization_on</span>
              <span className="text-xs font-black text-emerald-700 dark:text-emerald-400 tracking-tighter">{user?.coins || 0} HC</span>
            </div>
            <Link to="/profile" className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden ml-2 ring-2 ring-emerald-500/10 border border-white dark:border-slate-800 block cursor-pointer">
               <img className="w-full h-full object-cover" src={user?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuCLAPJLKZzAqA8UW8tK1x381UG4xVN_14WQb_Mype7cqf0f6qtw7Aqa_4wvvaq2Fz-ywJd-txih1sNFBSEMWniX09Zdx7oic9G_HYVwbRFa1Z8eXucajdcfEax7ltlXiPdAiPt_0Zfn5xasqRbh5YBoF1Gl8QzgPwcrd2rOwSgfBAsGZTeAn2J7-_ZE6wJPVgOC9rJhSzcWPQD6sDVevAifLfD-qLfOpMnmXmRcuTfCKLVp9xcMZWjrql_-Hw0oLoFnQuRYZt1PWQ"} alt="avatar" />
            </Link>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto w-full space-y-12 flex-grow">
          {/* Hero */}
          <section className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-100 dark:border-slate-800 pb-12 transition-all">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-black">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <span className="text-[10px] uppercase tracking-[0.2em]">{habit?.category || 'General Growth Protocol'}</span>
              </div>
              <h1 className="font-headline text-5xl font-black text-slate-900 dark:text-white leading-tight tracking-tighter">{habit?.name || 'Protocol Offline'}</h1>
              <p className="text-slate-500 dark:text-slate-400 font-bold text-lg max-w-xl">Synchronized maintenance of {habit?.name?.toLowerCase()} for optimal neural output.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={handleComplete}
                className="px-8 py-4 rounded-2xl bg-emerald-600 text-white font-black text-sm uppercase tracking-widest hover:bg-emerald-700 shadow-xl shadow-emerald-600/20 active:scale-[0.98] transition-all"
              >
                Verify Execution
              </button>
            </div>
          </section>

          {/* Stats Bento */}
          <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1 bg-white dark:bg-slate-900 p-8 rounded-3xl flex flex-col justify-between h-48 relative overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 transition-all">
              <div>
                <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-2">Linear Momentum</p>
                <h2 className="font-headline text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{habit?.streak || 0} <span className="text-lg font-black text-slate-300 dark:text-slate-700 uppercase tracking-widest">DAYS</span></h2>
              </div>
              <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                Verified Streak
              </div>
            </div>

            <div className="md:col-span-2 bg-slate-900 dark:bg-slate-800 p-8 rounded-3xl flex flex-col justify-center shadow-xl transition-all">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-emerald-400 mb-1">Growth progression</p>
                  <h2 className="font-headline text-2xl font-black text-white tracking-tight">Level {user?.level || 1} <span className="text-emerald-400 uppercase tracking-widest text-xs ml-2">Architect</span></h2>
                </div>
                <div className="text-right text-[10px] font-black uppercase tracking-widest text-slate-500">
                  <span className="text-white">{user?.xp % 100}</span> / 100 XP TO SYNC
                </div>
              </div>
              <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden p-0.5">
                <div className="h-full bg-emerald-500 rounded-full transition-all duration-1000" style={{ width: `${user?.xp % 100}%` }}></div>
              </div>
            </div>

            <div className="md:col-span-1 bg-white dark:bg-slate-900 p-8 rounded-3xl flex flex-col justify-between h-48 shadow-sm border border-slate-100 dark:border-slate-800 transition-all">
              <div>
                <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-2">Total Yield</p>
                <h2 className="font-headline text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{habit?.completedDates?.length * (habit?.coinReward || 5)} <span className="text-lg font-black text-slate-300 dark:text-slate-700 uppercase tracking-widest">HC</span></h2>
              </div>
              <div className="flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm">payments</span>
                Accumulated Capital
              </div>
            </div>
          </section>

          {/* Chronology */}
          <section className="space-y-6">
            <h3 className="font-headline text-2xl font-black text-slate-900 dark:text-white tracking-tight">Protocol Chronology</h3>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 transition-all">
              <div className="grid grid-rows-7 grid-flow-col gap-1.5 overflow-x-auto pb-4">
                {heatmap.map((val, i) => (
                  <div key={i} className={`w-3 h-3 rounded-[3px] transition-colors ${
                    val === 0 ? 'bg-slate-50 dark:bg-slate-800/50' : 
                    val === 1 ? 'bg-emerald-100 dark:bg-emerald-900/30' :
                    val === 2 ? 'bg-emerald-300 dark:bg-emerald-700/50' : 'bg-emerald-500 shadow-sm'
                  }`}></div>
                ))}
              </div>
              <div className="flex justify-between items-center mt-6 text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">
                <span>Synchronized Logs</span>
                <div className="flex gap-2 items-center">
                   <span>Lower yield</span>
                   <div className="flex gap-1">
                     <div className="w-2 h-2 bg-slate-50 dark:bg-slate-800 rounded-[1px]"></div>
                     <div className="w-2 h-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-[1px]"></div>
                     <div className="w-2 h-2 bg-emerald-300 dark:bg-emerald-700/50 rounded-[1px]"></div>
                     <div className="w-2 h-2 bg-emerald-500 rounded-[1px]"></div>
                   </div>
                   <span>Higher yield</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-12 px-8 mt-auto transition-all">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="text-lg font-black text-slate-900 dark:text-white tracking-tight font-headline">Habit Economy</span>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">© 2024 PRECISION GROWTH PROTOCOL</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default HabitDetails;
