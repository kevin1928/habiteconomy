import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Analytics = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);

    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/habits', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setHabits(response.data);
      } catch (err) {
        console.error('Failed to fetch data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const calculateConsistency = (habit) => {
    if (!habit.createdAt || habit.completedDates.length === 0) return 0;
    const start = new Date(habit.createdAt);
    const today = new Date();
    const diffTime = Math.abs(today - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    return Math.min(100, Math.round((habit.completedDates.length / diffDays) * 100));
  };

  const getCategoryStats = () => {
    const categories = ['Health', 'Code', 'Mind', 'Wealth'];
    return categories.map(cat => {
      const catHabits = habits.filter(h => h.category === cat);
      const avgConsistency = catHabits.length > 0 
        ? catHabits.reduce((acc, h) => acc + calculateConsistency(h), 0) / catHabits.length 
        : 0;
      return { name: cat, count: catHabits.length, consistency: Math.round(avgConsistency) };
    });
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950">
      <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const stats = getCategoryStats();
  const totalConsistency = habits.length > 0 
    ? Math.round(habits.reduce((acc, h) => acc + calculateConsistency(h), 0) / habits.length)
    : 0;

  return (
    <div className="flex min-h-screen bg-[#f8fafb] dark:bg-slate-950 transition-colors duration-300 font-body">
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
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm">Dashboard</span>
          </Link>
          <Link to="/analytics" className="flex items-center gap-3 px-4 py-3 text-emerald-700 dark:text-emerald-400 font-bold border-r-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 transition-all duration-150">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>query_stats</span>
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
          <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150">
            <span className="material-symbols-outlined">account_circle</span>
            <span className="text-sm">Profile</span>
          </Link>
        </nav>
        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
           <Link to="/dashboard" className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Hub
          </Link>
        </div>
      </aside>

      <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
        {/* TopNavBar */}
        <header className="w-full h-16 sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 flex justify-between items-center px-8">
          <div className="flex items-center gap-4">
             <h2 className="text-sm font-black font-headline text-slate-900 dark:text-white uppercase tracking-widest">Neural Insights</h2>
          </div>
          <div className="flex items-center gap-6 text-slate-400">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 rounded-full border border-emerald-100/50 dark:border-emerald-500/20">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-sm">monetization_on</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold font-headline text-sm tracking-tight">{user?.coins || 0} HC</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden ml-2 ring-2 ring-emerald-500/10 border border-white dark:border-slate-800">
              <img className="w-full h-full object-cover" src={user?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuCLAPJLKZzAqA8UW8tK1x381UG4xVN_14WQb_Mype7cqf0f6qtw7Aqa_4wvvaq2Fz-ywJd-txih1sNFBSEMWniX09Zdx7oic9G_HYVwbRFa1Z8eXucajdcfEax7ltlXiPdAiPt_0Zfn5xasqRbh5YBoF1Gl8QzgPwcrd2rOwSgfBAsGZTeAn2J7-_ZE6wJPVgOC9rJhSzcWPQD6sDVevAifLfD-qLfOpMnmXmRcuTfCKLVp9xcMZWjrql_-Hw0oLoFnQuRYZt1PWQ"} alt="avatar" />
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-12 flex-grow w-full">
          <header className="space-y-1">
            <h2 className="text-4xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Performance Audit</h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">Statistical breakdown of your behavioral consistency across all protocols.</p>
          </header>

          {/* High-Level Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl flex flex-col justify-between h-48 group">
              <span className="material-symbols-outlined text-emerald-400 text-4xl mb-4 group-hover:scale-110 transition-transform">bolt</span>
              <div>
                <p className="text-3xl font-black font-headline">{habits.length}</p>
                <p className="text-[10px] uppercase font-black text-emerald-400/60 tracking-widest">Active Protocols</p>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between h-48">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-4xl mb-4">analytics</span>
              <div>
                <p className="text-3xl font-black font-headline text-slate-900 dark:text-white">{totalConsistency}%</p>
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Total Consistency</p>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between h-48">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-4xl mb-4">verified</span>
              <div>
                <p className="text-3xl font-black font-headline text-slate-900 dark:text-white">
                  {habits.reduce((acc, h) => acc + h.completedDates.length, 0)}
                </p>
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Total Verifications</p>
              </div>
            </div>
            <div className="bg-emerald-600 p-8 rounded-3xl text-white shadow-xl shadow-emerald-600/20 flex flex-col justify-between h-48">
              <span className="material-symbols-outlined text-white text-4xl mb-4">star</span>
              <div>
                <p className="text-3xl font-black font-headline text-white">{user?.level || 1}</p>
                <p className="text-[10px] uppercase font-black text-emerald-100/60 tracking-widest">Neural Rank</p>
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          <section className="space-y-8">
             <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                <span className="material-symbols-outlined">category</span>
              </div>
              <h3 className="text-2xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Departmental Efficiency</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map(s => (
                <div key={s.name} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start">
                    <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-tighter text-lg">{s.name}</h4>
                    <span className="px-2 py-1 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded text-[10px] font-black">{s.count} Rituals</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Consistency</span>
                      <span className="text-emerald-600 font-black text-xl">{s.consistency}%</span>
                    </div>
                    <div className="h-2 bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.3)]" style={{ width: `${s.consistency}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Deep Dive List */}
          <section className="bg-white dark:bg-slate-900 rounded-[40px] p-10 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
            <h3 className="text-2xl font-black font-headline text-slate-900 dark:text-white mb-10 tracking-tight">Long-Term Habit Retention</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-50 dark:border-slate-800">
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Ritual</th>
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Classification</th>
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Verifications</th>
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Efficiency</th>
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Current Streak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {habits.map(h => {
                    const consistency = calculateConsistency(h);
                    return (
                      <tr key={h._id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                        <td className="py-6 px-4">
                          <p className="font-bold text-slate-900 dark:text-white">{h.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">ID: {h._id.slice(-6)}</p>
                        </td>
                        <td className="py-6 px-4">
                          <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest">{h.category || 'General'}</span>
                        </td>
                        <td className="py-6 px-4 font-black text-slate-900 dark:text-white">{h.completedDates.length}</td>
                        <td className="py-6 px-4">
                          <div className="flex items-center gap-3">
                            <span className={`font-black ${consistency > 80 ? 'text-emerald-500' : consistency > 50 ? 'text-amber-500' : 'text-slate-400'}`}>{consistency}%</span>
                            <div className="w-16 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500" style={{ width: `${consistency}%` }}></div>
                            </div>
                          </div>
                        </td>
                        <td className="py-6 px-4">
                           <div className="flex items-center gap-2">
                             <span className="material-symbols-outlined text-amber-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                             <span className="font-black text-slate-900 dark:text-white">{h.streak || 0} Days</span>
                           </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-12 px-8 mt-auto transition-all">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="text-lg font-black text-slate-900 dark:text-white tracking-tight font-headline">Habit Economy</span>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">© 2024 PRECISION GROWTH PROTOCOL</p>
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

export default Analytics;
