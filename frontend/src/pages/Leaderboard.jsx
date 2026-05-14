import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Leaderboard = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('Month');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const token = localStorage.getItem('token');
        const [leaderboardRes, userRes] = await Promise.all([
          axios.get('http://localhost:5000/api/users/leaderboard', {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get('http://localhost:5000/api/users/me', {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);
        setUsers(leaderboardRes.data);
        setUser(userRes.data);
        localStorage.setItem('user', JSON.stringify(userRes.data));
      } catch (err) {
        console.error('Failed to fetch leaderboard or user data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  const getTitle = (level) => {
    if (level > 20) return 'Elite Architect';
    if (level > 10) return 'Senior Practitioner';
    return 'Clinical Fellow';
  };
  
  return (
    <div className="flex min-h-screen bg-[#f8fafb] dark:bg-slate-950 transition-colors duration-300">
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
          <Link to="/leaderboard" className="flex items-center gap-3 px-4 py-3 text-emerald-700 dark:text-emerald-400 font-bold border-r-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>leaderboard</span>
            <span className="text-sm">Global Rankings</span>
          </Link>
          <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined">account_circle</span>
            <span className="text-sm">Profile</span>
          </Link>
          <Link to="/settings" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-sm">Settings</span>
          </Link>
        </nav>
        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
           <button onClick={() => window.location.href='/dashboard'} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
            Back to Hub
          </button>
        </div>
      </aside>

      <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
        {/* Top bar for consistency */}
        <header className="w-full h-16 sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 flex justify-between items-center px-8">
          <div className="flex items-center gap-4 w-1/3">
             <h2 className="text-sm font-black font-headline text-slate-900 dark:text-white uppercase tracking-widest">Leaderboard Analysis</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 rounded-full border border-emerald-100/50 dark:border-emerald-500/20">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-sm">monetization_on</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold font-headline text-sm tracking-tight">{user?.coins || 0} HC</span>
            </div>
            <div className="flex items-center gap-4 text-slate-400">
              <Link to="/notifications" className="hover:text-emerald-500 transition-all relative flex items-center">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900"></span>
              </Link>
              <Link to="/settings" className="hover:text-emerald-500 transition-all flex items-center">
                <span className="material-symbols-outlined">settings</span>
              </Link>
              <Link to="/profile" className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden ml-2 ring-2 ring-emerald-500/10 border border-white dark:border-slate-800 block cursor-pointer">
                <img className="w-full h-full object-cover" src={user?.avatar || "https://avatar.iran.liara.run/public"} alt="avatar" />
              </Link>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-12 flex-grow">
          <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-emerald-600 dark:text-emerald-400 font-black tracking-widest text-[10px] uppercase mb-3 font-headline">Global Metrics</p>
              <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-4 font-headline transition-colors">Global Rankings</h1>
              <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed font-medium">Quantify your discipline. Compete with a global network of practitioners committed to clinical excellence.</p>
            </div>
            <div className="flex gap-2 p-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
              <button 
                onClick={() => setTimeRange('Month')}
                className={`px-6 py-2.5 font-black rounded-lg text-[10px] uppercase tracking-widest transition-all ${timeRange === 'Month' ? 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
              >
                This Month
              </button>
              <button 
                onClick={() => setTimeRange('All')}
                className={`px-6 py-2.5 font-black rounded-lg text-[10px] uppercase tracking-widest transition-all ${timeRange === 'All' ? 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
              >
                All Time
              </button>
            </div>
          </header>

          {/* Stats Bento */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
            <div className="md:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 flex flex-col justify-between relative overflow-hidden shadow-sm transition-all">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2 block font-label">Performance Insight</span>
                <h3 className="text-sm font-medium text-slate-400 mb-6">Your Current Standing</h3>
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">#124</span>
                  <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-bold text-sm bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded">
                     ↑ 12
                  </div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Top 5% of all active practitioners</p>
              </div>
              <div className="mt-8 pt-8 border-t border-slate-50 dark:border-slate-800">
                <div className="flex justify-between items-center">
                  <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Next Milestone: <span className="font-bold text-slate-900 dark:text-white">Top 100</span></div>
                  <div className="w-32 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[82%] shadow-lg shadow-emerald-500/20"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-all">
                <span className="font-headline font-black text-[10px] uppercase tracking-widest text-slate-400 block mb-4">Daily Global Avg</span>
                <div className="text-4xl font-black text-slate-900 dark:text-white mb-2">2,480 <span className="text-lg font-medium text-slate-400 uppercase tracking-widest">XP</span></div>
                <p className="text-xs text-emerald-600 font-bold tracking-tight">+4.2% from last cycle</p>
              </div>
              <div className="bg-emerald-600 rounded-3xl p-8 flex flex-col justify-between text-white shadow-xl shadow-emerald-600/20">
                <span className="font-headline font-black text-[10px] uppercase tracking-widest block mb-4 opacity-70">Leaderboard Pot</span>
                <div className="text-4xl font-black mb-2 tracking-tighter">50,000 <span className="text-lg opacity-60">HC</span></div>
                <p className="text-xs font-bold opacity-80 uppercase tracking-widest">Allocated this month</p>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 transition-all">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50">
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Rank</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">User</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Level/Title</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">HabitCoins</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">7-Day Activity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {users.map((u, index) => (
                    <tr key={u._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                      <td className="px-8 py-6">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black italic text-sm ${index === 0 ? 'bg-yellow-400/10 text-yellow-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                          {index + 1}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-800" src={u.avatar || "https://avatar.iran.liara.run/public"} alt={u.name} />
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white text-sm">{u.name}</div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{u.name.toLowerCase().replace(' ', '_')}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest">{getTitle(u.level)}</span>
                      </td>
                      <td className="px-8 py-6 font-headline font-black text-slate-900 dark:text-white tracking-tighter">{u.xp} XP</td>
                      <td className="px-8 py-6">
                        <div className="flex items-end gap-1 h-6">
                          {[3, 4, 5, 6, 5, 6, 4].map((a, i) => (
                            <div key={i} className="w-1.5 rounded-full bg-emerald-500" style={{ height: `${a * 4}px`, opacity: a / 6 }}></div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {/* User Row (if not in top 10) */}
                  {!users.some(u => u._id === user?._id) && (
                    <tr className="bg-emerald-50/30 dark:bg-emerald-500/5 border-l-4 border-emerald-500">
                      <td className="px-8 py-6">
                        <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-black italic shadow-lg shadow-emerald-500/20">#</div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-800" src={user?.avatar || "https://avatar.iran.liara.run/public"} alt="you" />
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white text-sm">You (Recent)</div>
                            <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-widest">{getTitle(user?.level)}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest">LVL {user?.level || 1}</span>
                      </td>
                      <td className="px-8 py-6 font-headline font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">{user?.xp || 0} XP</td>
                      <td className="px-8 py-6">
                        <div className="flex items-end gap-1 h-6">
                          {[3, 2, 4, 6, 5, 4, 6].map((a, i) => (
                            <div key={i} className="w-1.5 rounded-full bg-emerald-500" style={{ height: `${a * 4}px`, opacity: a / 6 }}></div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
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

export default Leaderboard;
