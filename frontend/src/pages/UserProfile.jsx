import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editAvatar, setEditAvatar] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchUserData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/users/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const freshUser = response.data;
        setUser(freshUser);
        setEditName(freshUser.name || '');
        setEditEmail(freshUser.email || '');
        setEditAvatar(freshUser.avatar || '');
        localStorage.setItem('user', JSON.stringify(freshUser));
      } catch (err) {
        console.error('Failed to fetch user data', err);
        const cachedUser = JSON.parse(localStorage.getItem('user'));
        setUser(cachedUser);
        setEditName(cachedUser?.name || '');
        setEditEmail(cachedUser?.email || '');
        setEditAvatar(cachedUser?.avatar || '');
      }
    };

    fetchUserData();
  }, [navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put('http://localhost:5000/api/users/me', {
        name: editName,
        email: editEmail,
        avatar: editAvatar
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const updatedUser = response.data;
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update profile', err);
      const updatedUser = { ...user, name: editName, email: editEmail, avatar: editAvatar };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setIsEditing(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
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
          <Link to="/leaderboard" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined">leaderboard</span>
            <span className="text-sm">Global Rankings</span>
          </Link>
          <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-emerald-700 dark:text-emerald-400 font-bold border-r-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
            <span className="text-sm">Profile</span>
          </Link>
          <Link to="/settings" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-sm">Settings</span>
          </Link>
        </nav>
        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <button onClick={() => window.location.href = '/dashboard'} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95">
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
            <div className="relative w-full max-w-xs">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-sm">search</span>
              <input className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-emerald-500/20 placeholder-slate-400 dark:placeholder-slate-500 dark:text-white font-medium transition-all" placeholder="Search neural insights..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 rounded-full border border-emerald-100/50 dark:border-emerald-500/20">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-sm">monetization_on</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold font-headline text-sm tracking-tight">{user?.coins || 0} HC</span>
            </div>
            <div className="flex items-center gap-4 text-slate-400">
              <Link to="/notifications" className="hover:text-emerald-500 transition-all relative flex items-center">
                <span className="material-symbols-outlined">notifications</span>
              </Link>
              <Link to="/settings" className="hover:text-emerald-500 transition-all flex items-center">
                <span className="material-symbols-outlined">settings</span>
              </Link>
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden ml-2 ring-2 ring-emerald-500/10 border border-white dark:border-slate-800">
                <img className="w-full h-full object-cover" src={user?.avatar || "https://avatar.iran.liara.run/public"} alt="avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* Profile Content */}
        <div className="p-8 max-w-5xl mx-auto space-y-12 flex-grow w-full">
          {/* Header section */}
          <section className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-8 relative overflow-hidden transition-all">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-emerald-600 to-emerald-400"></div>

            <div className="relative z-10 w-32 h-32 rounded-full border-4 border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-700 shadow-lg overflow-hidden mt-10 md:mt-16 shrink-0 group">
              <img className="w-full h-full object-cover" src={isEditing ? (editAvatar || "https://avatar.iran.liara.run/public") : (user?.avatar || "https://avatar.iran.liara.run/public")} alt="avatar" />
              {isEditing && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer" onClick={() => fileInputRef.current.click()}>
                  <span className="material-symbols-outlined text-white">photo_camera</span>
                </div>
              )}
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
            </div>

            <div className="relative z-10 flex-1 text-center md:text-left mt-0 md:mt-20">
              {isEditing ? (
                <div className="space-y-3">
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full max-w-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-4 text-xl font-black font-headline text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20" placeholder="Name" />
                  <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} className="w-full max-w-sm block bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-4 text-sm font-medium text-slate-500 dark:text-slate-400 focus:ring-2 focus:ring-emerald-500/20" placeholder="Email" />
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-black font-headline tracking-tight text-slate-900 dark:text-white">{user?.name || 'User Profile'}</h2>
                  <p className="text-slate-500 dark:text-slate-400 font-medium">{user?.email || 'user@example.com'}</p>
                </>
              )}

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-6">
                <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest rounded-full border border-emerald-100 dark:border-emerald-500/20">
                  Rank: Neural Optimizer
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">
                  Joined: 2024
                </span>
              </div>
            </div>

            <div className="relative z-10 mt-0 md:mt-20 flex gap-2">
              {isEditing ? (
                <>
                  <button onClick={() => {
                    setIsEditing(false);
                    setEditName(user?.name || '');
                    setEditEmail(user?.email || '');
                    setEditAvatar(user?.avatar || '');
                  }} className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 px-6 py-2.5 rounded-xl text-xs font-black transition-all shadow-sm active:scale-95">
                    Cancel
                  </button>
                  <button onClick={handleSaveProfile} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-xs font-black transition-all shadow-lg active:scale-95">
                    Save Changes
                  </button>
                </>
              ) : (
                <button onClick={() => setIsEditing(true)} className="bg-slate-900 dark:bg-emerald-600 text-white px-6 py-2.5 rounded-xl text-xs font-black transition-all shadow-lg active:scale-95">
                  Edit Profile
                </button>
              )}
            </div>
          </section>

          {/* Stats Bento */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 dark:bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden group shadow-xl flex flex-col justify-between transition-all">
              <span className="material-symbols-outlined text-4xl text-emerald-400 mb-6">bolt</span>
              <div>
                <p className="text-4xl font-black font-headline tracking-tighter text-white">{user?.xp || 0}</p>
                <p className="text-emerald-400/60 font-bold text-xs uppercase tracking-tight mt-1">Total Experience</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 relative overflow-hidden shadow-sm flex flex-col justify-between transition-all">
              <span className="material-symbols-outlined text-4xl text-slate-200 dark:text-slate-700 mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>stat_3</span>
              <div>
                <p className="text-4xl font-black font-headline tracking-tighter text-slate-900 dark:text-white">Level {user?.level || 1}</p>
                <p className="text-slate-400 dark:text-slate-500 font-bold text-xs uppercase tracking-tight mt-1">Current Tier</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 relative overflow-hidden shadow-sm flex flex-col justify-between transition-all">
              <span className="material-symbols-outlined text-4xl text-emerald-600 dark:text-emerald-400 mb-6">monetization_on</span>
              <div>
                <p className="text-4xl font-black font-headline tracking-tighter text-emerald-600 dark:text-emerald-400">{user?.coins || 0}</p>
                <p className="text-slate-400 dark:text-slate-500 font-bold text-xs uppercase tracking-tight mt-1">Habit Coins</p>
              </div>
            </div>
          </div>

          {/* Achievement Gallery */}
          <section className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Achievement Gallery</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl flex items-center gap-4 border border-transparent hover:border-slate-200 dark:hover:border-emerald-500/20 transition-all">
                <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">7 Days Morning Meditation</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-1">Completed</p>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl flex items-center gap-4 border border-transparent hover:border-slate-200 dark:hover:border-emerald-500/20 transition-all">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bedtime</span>
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">Sleep Score &gt; 90 for 2 Weeks</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-1">Completed</p>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl flex items-center gap-4 border border-transparent hover:border-slate-200 dark:hover:border-emerald-500/20 transition-all">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>query_stats</span>
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">30 Consecutive Data Logs</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-1">In Progress (24/30)</p>
                </div>
              </div>
            </div>
          </section>

          {/* Security & Preferences */}
          <section className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Security & Preferences</h3>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-6">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">Public Profile</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium mt-1 max-w-sm">Disabling rank status will hide your XP metrics from the global leaderboard and network peers.</p>
                </div>
                <div className="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">Assigned Optimizer</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium mt-1">Your next neural review is scheduled for Tuesday, 09:00 AM.</p>
                </div>
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-lg">Dr. Vane</span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default UserProfile;
