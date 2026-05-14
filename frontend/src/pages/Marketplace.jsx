import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Marketplace = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      try {
        const res = await axios.get('http://localhost:5000/api/users/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(res.data);
        localStorage.setItem('user', JSON.stringify(res.data));
      } catch (err) {
        console.error(err);
      }
    };

    const fetchRewards = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/rewards');
        setRewards(res.data);
      } catch (err) {
        console.error('Failed to fetch rewards', err);
      }
    };

    fetchUser();
    fetchRewards();
  }, [navigate]);

  const handleRedeem = async (reward) => {
    if (user.coins < reward.price) {
      alert('Insufficient HabitCoins for this protocol.');
      return;
    }

    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post('http://localhost:5000/api/users/redeem', 
        { price: reward.price },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      const updatedUser = { ...user, coins: res.data.coins };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setMessage(`Successfully redeemed: ${reward.title}`);
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      alert(err.response?.data?.error || 'Redemption failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const filteredRewards = selectedCategory === 'All' 
    ? rewards 
    : rewards.filter(r => r.category === selectedCategory);

  return (
    <div className="flex min-h-screen bg-[#f8fafb] dark:bg-slate-950 transition-colors duration-300 font-body">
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
          <Link to="/marketplace" className="flex items-center gap-3 px-4 py-3 text-emerald-700 dark:text-emerald-400 font-bold border-r-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
            <span className="text-sm">Marketplace</span>
          </Link>
          <Link to="/leaderboard" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined">leaderboard</span>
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
          <button onClick={() => navigate('/dashboard')} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
            Back to Hub
          </button>
          <button onClick={handleLogout} className="w-full text-slate-400 hover:text-red-500 py-3 rounded-xl flex items-center justify-center gap-2 transition-all font-medium text-sm">
            <span className="material-symbols-outlined text-sm">logout</span>
            Terminate Session
          </button>
        </div>
      </aside>

      <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
        {/* TopNavBar */}
        <header className="w-full h-16 sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 flex justify-between items-center px-8">
          <div className="flex items-center gap-4 w-1/3">
            <h2 className="text-sm font-black font-headline text-slate-900 dark:text-white uppercase tracking-widest">Marketplace Protocols</h2>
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

        {/* Marketplace Content */}
        <div className="p-8 max-w-7xl mx-auto space-y-12 flex-grow w-full">
          {message && (
            <div className="fixed top-20 right-8 z-[100] bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right duration-300">
              <span className="material-symbols-outlined text-emerald-400">check_circle</span>
              <p className="font-bold text-sm tracking-tight">{message}</p>
            </div>
          )}

          {/* Hero Header */}
          <header className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-emerald-600 dark:text-emerald-400 font-black tracking-widest text-[10px] uppercase mb-3 font-headline">Growth Investment</p>
                <h1 className="font-headline text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight transition-colors">
                  Marketplace
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg mt-4 font-medium leading-relaxed">
                  Liquidate your clinical performance into premium wellness assets. Your discipline is the primary currency.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-5 transition-all">
                  <div className="bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-2xl text-emerald-600 dark:text-emerald-400">
                    <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Available Reserve</p>
                    <p className="text-3xl font-black font-headline text-slate-900 dark:text-white tracking-tighter">{user?.coins || 0} HC</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Categories */}
          <div className="flex flex-wrap gap-3 mb-12">
            {[ 'All', 'Wellness', 'Break', 'Entertainment', 'Learning' ].map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                  selectedCategory === cat 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
                    : 'bg-white dark:bg-slate-900 text-slate-400 border border-slate-100 dark:border-slate-800 hover:border-emerald-500 hover:text-emerald-600'
                }`}
              >
                {cat === 'All' ? 'All Protocols' : cat === 'Break' ? 'Neuro-Rest' : cat === 'Learning' ? 'Knowledge' : cat}
              </button>
            ))}
          </div>

          {/* Marketplace Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
            {filteredRewards.length > 0 ? (
              filteredRewards.map(reward => (
                <div key={reward.id || reward._id} className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col border border-slate-100 dark:border-slate-800">
                  <div className="relative h-64 overflow-hidden">
                    <img alt={reward.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={reward.image} />
                    <div className="absolute top-4 left-4">
                      <span className={`${reward.categoryColor || 'bg-emerald-500/20 text-emerald-600'} backdrop-blur-xl text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-white/20`}>
                        {reward.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="font-headline text-xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">{reward.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8 flex-grow font-medium">{reward.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-xl">monetization_on</span>
                        <span className="font-headline font-black text-2xl text-slate-900 dark:text-white tracking-tighter">{reward.price}</span>
                      </div>
                      <button 
                        onClick={() => handleRedeem(reward)}
                        disabled={loading}
                        className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 active:scale-[0.98] transition-all disabled:opacity-50 shadow-lg shadow-emerald-600/10"
                      >
                        {loading ? 'SYNCING...' : 'REDEEM'}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl">
                <span className="material-symbols-outlined text-6xl text-slate-200 dark:text-slate-800 mb-4">inventory_2</span>
                <p className="text-slate-400 dark:text-slate-600 font-black uppercase tracking-widest text-sm">No protocols available in this sector.</p>
              </div>
            )}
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

export default Marketplace;
