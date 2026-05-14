import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activityDates, setActivityDates] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [newHabitName, setNewHabitName] = useState('');
  const [streakAnimate, setStreakAnimate] = useState(false);
  const [newHabitFrequency, setNewHabitFrequency] = useState('daily');
  const [newHabitCategory, setNewHabitCategory] = useState('General');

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
        setUser(response.data);
        localStorage.setItem('user', JSON.stringify(response.data));
      } catch (err) {
        console.error('Failed to fetch user data', err);
        setUser(JSON.parse(localStorage.getItem('user')));
      }
    };

    fetchUserData();

    const fetchHabits = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/habits', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setHabits(response.data);
      } catch (err) {
        console.error('Failed to fetch habits', err);
      } finally {
        setLoading(false);
      }
    };

    const fetchActivity = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/users/activity', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setActivityDates(response.data);
      } catch (err) {
        console.error('Failed to fetch activity', err);
      }
    };

    fetchHabits();
    fetchActivity();
  }, [navigate]);

  const isHabitCompletedToday = (habit) => {
    if (!habit.completedDates || habit.completedDates.length === 0) return false;
    const today = new Date().toDateString();
    return habit.completedDates.some(date => new Date(date).toDateString() === today);
  };

  const handleCompleteHabit = async (e, habitId) => {
    e.preventDefault();
    e.stopPropagation();
    const token = localStorage.getItem('token');
    try {
      const response = await axios.post(`http://localhost:5000/api/habits/${habitId}/complete`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Update local user data
      const currentUser = JSON.parse(localStorage.getItem('user'));
      const updatedUser = { ...currentUser, ...response.data.user };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);

      // Activate Streak Resilience Visual Feedback
      setStreakAnimate(true);
      setTimeout(() => setStreakAnimate(false), 2000);

      // Refresh habits and activity to show checkmark and update grid
      const habitsRes = await axios.get('http://localhost:5000/api/habits', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHabits(habitsRes.data);
      
      const activityRes = await axios.get('http://localhost:5000/api/users/activity', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setActivityDates(activityRes.data);
    } catch (err) {
      console.error('Failed to complete habit', err);
    }
  };

  const getWeeklyData = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toDateString();
      
      const completionsOnDay = habits.filter(habit => 
        habit.completedDates && habit.completedDates.some(date => new Date(date).toDateString() === dateStr)
      );
      
      const count = completionsOnDay.length;
      const percentage = habits.length > 0 ? (count / habits.length) * 100 : 0;
      const wasLoggedIn = activityDates.includes(dateStr);
      
      days.push({ 
        percentage, 
        count, 
        date: d, 
        active: wasLoggedIn || count > 0,
        wasLoggedIn,
        dayName: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]
      });
    }
    return days;
  };

  const calculateOverallStreak = () => {
    // A simplified overall streak: longest streak among all habits or just today's status
    const streaks = habits.map(h => h.streak || 0);
    return streaks.length > 0 ? Math.max(...streaks) : 0;
  };

  const handleAddHabit = async (e) => {
    e.preventDefault();
    if (!newHabitName) return;
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    try {
      await axios.post('http://localhost:5000/api/habits', {
        name: newHabitName,
        userId: user._id,
        frequency: newHabitFrequency,
        category: newHabitCategory,
        xpReward: 10,
        coinReward: 5
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setNewHabitName('');
      setIsModalOpen(false);

      // Refresh habits
      const response = await axios.get('http://localhost:5000/api/habits', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHabits(response.data);
    } catch (err) {
      console.error('Failed to add habit', err);
    }
  };

  const handleEditHabit = async (e) => {
    e.preventDefault();
    if (!editingHabit.name) return;
    const token = localStorage.getItem('token');
    try {
      await axios.put(`http://localhost:5000/api/habits/${editingHabit._id}`, editingHabit, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsEditModalOpen(false);
      const response = await axios.get('http://localhost:5000/api/habits', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHabits(response.data);
    } catch (err) {
      console.error('Failed to edit habit', err);
    }
  };

  const handleDeleteHabit = async (e, habitId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this ritual?')) return;
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:5000/api/habits/${habitId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHabits(prev => prev.filter(h => h._id !== habitId));
    } catch (err) {
      console.error('Failed to delete habit', err);
    }
  };

  const openEditModal = (e, habit) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingHabit({ ...habit });
    setIsEditModalOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const [searchQuery, setSearchQuery] = useState('');

  const filteredHabits = habits.filter(habit => 
    habit.name && habit.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="flex items-center justify-center min-h-screen bg-surface">
    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>;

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
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-emerald-700 dark:text-emerald-400 font-bold border-r-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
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
          <button onClick={() => setIsModalOpen(true)} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
            New Ritual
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
              <input 
                className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-emerald-500/20 placeholder-slate-400 dark:placeholder-slate-500 dark:text-white font-medium transition-all" 
                placeholder="Search rituals..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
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

        {/* Dashboard Content */}
        <div className="p-8 max-w-7xl mx-auto space-y-12 flex-grow">
          {/* Welcome & Hero */}
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600/70 mb-2 block font-headline">Status: High Performance</span>
              <h2 className="text-4xl font-black font-headline tracking-tight text-slate-900 dark:text-white transition-colors">Neural Dashboard</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium max-w-md">Synchronized with your personal growth protocol, {user?.name?.split(' ')[0]}.</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 transition-all">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>stat_3</span>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Growth Index</p>
                  <p className="text-xl font-bold font-headline text-slate-900 dark:text-white">Level {user?.level || 1} • {user?.xp || 0} XP</p>
                </div>
              </div>
            </div>
          </section>

          {/* Daily Streak & Momentum System */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className={`md:col-span-4 bg-emerald-600 dark:bg-emerald-600 rounded-3xl p-8 text-white relative overflow-hidden group shadow-xl shadow-emerald-600/20 transition-all duration-500 ${streakAnimate ? 'ring-4 ring-emerald-400 ring-offset-4 dark:ring-offset-slate-900 scale-[1.02]' : ''}`}>
              <div className={`absolute -bottom-10 -right-10 p-8 opacity-20 group-hover:scale-110 transition-transform duration-700 pointer-events-none ${streakAnimate ? 'animate-bounce' : ''}`}>
                <span className="material-symbols-outlined text-[180px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              </div>
              <p className="text-emerald-100 font-black uppercase tracking-widest text-[10px] mb-8 flex items-center gap-2">
                Streak Resilience
                {streakAnimate && <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>}
              </p>
              <div className="space-y-1">
                <div className={`flex items-baseline gap-2 transition-all duration-300 ${streakAnimate ? 'translate-y-[-4px]' : ''}`}>
                  <p className="text-6xl font-black font-headline tracking-tighter text-white">{user?.currentOverallStreak || 0}</p>
                  <p className="text-emerald-200 font-bold text-lg uppercase tracking-tight">Days</p>
                </div>
                <p className="text-emerald-100/60 font-bold text-xs uppercase tracking-tight">Best All-Time: {user?.bestStreak || 0} Days</p>
              </div>
              <div className="mt-10 flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-emerald-600 bg-emerald-400 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                    </div>
                  ))}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-100">Top 5% Streaker</span>
              </div>
            </div>

            <div className="md:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 flex flex-col justify-between shadow-sm transition-all group">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-black font-headline text-slate-900 dark:text-white">Economic Reserve</h3>
                  <p className="text-sm font-medium text-slate-400 mt-1">Liquidated behavioral performance</p>
                </div>
                <div className="text-right">
                  <span className="text-5xl font-black font-headline text-slate-900 dark:text-white tracking-tighter group-hover:text-emerald-600 transition-colors">
                    {user?.coins || 0}
                  </span>
                  <span className="text-slate-300 dark:text-slate-600 font-black text-xs block mt-1 tracking-widest uppercase">HabitCoins</span>
                </div>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-4">
                  <Link to="/marketplace" className="bg-slate-900 dark:bg-slate-800 text-white px-6 py-3 rounded-xl text-[10px] font-black tracking-widest uppercase hover:bg-emerald-600 transition-all shadow-lg shadow-slate-900/10">Go to Marketplace</Link>
                  <Link to="/leaderboard" className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-6 py-3 rounded-xl text-[10px] font-black tracking-widest uppercase hover:bg-slate-100 transition-all">Leaderboard</Link>
                </div>
                <div className="hidden md:flex flex-col items-end">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Next Payout</span>
                   <span className="text-xs font-bold text-slate-900 dark:text-white">2d 14h 22m</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="text-xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Active Rituals</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-1">Daily Compliance</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="p-2 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors">
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>
              <div className="space-y-4">
                {filteredHabits.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                    <span className="material-symbols-outlined text-slate-200 dark:text-slate-700 text-4xl mb-4">history_edu</span>
                    <p className="text-slate-400 dark:text-slate-600 text-sm font-bold uppercase tracking-widest">No Rituals Found</p>
                    {habits.length === 0 && <button onClick={() => setIsModalOpen(true)} className="mt-4 text-emerald-600 dark:text-emerald-400 font-black text-xs hover:underline uppercase tracking-tighter">Initialize First Protocol</button>}
                  </div>
                ) : (
                  filteredHabits.map(habit => {
                    const isCompleted = isHabitCompletedToday(habit);
                    return (
                      <div key={habit._id} className="relative group/card">
                        <Link to={`/habit/${habit._id}`} className={`p-5 rounded-2xl flex items-center gap-4 transition-all hover:translate-x-1 group border ${isCompleted ? 'bg-emerald-50/50 dark:bg-emerald-500/10 border-emerald-500/20' : 'bg-slate-50 dark:bg-slate-800/50 border-transparent hover:border-emerald-500/20 hover:bg-white dark:hover:bg-slate-800 hover:shadow-md'}`}>
                          <div className={`w-12 h-12 rounded-xl shadow-sm flex items-center justify-center transition-all ${isCompleted ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white'}`}>
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                          </div>
                          <div className="flex-1">
                            <p className={`font-bold text-sm tracking-tight ${isCompleted ? 'text-emerald-900 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>{habit.name}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest">{habit.frequency}</p>
                              <span className="text-[10px] text-emerald-500 font-black tracking-tighter">• {habit.streak || 0}D STREAK</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                             <button 
                               onClick={(e) => openEditModal(e, habit)}
                               className="opacity-0 group-hover/card:opacity-100 p-2 text-slate-300 hover:text-emerald-500 transition-all"
                             >
                               <span className="material-symbols-outlined text-sm">edit</span>
                             </button>
                             <button 
                               onClick={(e) => handleDeleteHabit(e, habit._id)}
                               className="opacity-0 group-hover/card:opacity-100 p-2 text-slate-300 hover:text-red-500 transition-all"
                             >
                               <span className="material-symbols-outlined text-sm">delete</span>
                             </button>
                             <button 
                              onClick={(e) => !isCompleted && handleCompleteHabit(e, habit._id)} 
                              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${isCompleted ? 'bg-emerald-500 border-emerald-500' : 'border-slate-200 dark:border-slate-700 hover:bg-emerald-500 hover:border-emerald-500 group/check'}`}
                              disabled={isCompleted}
                            >
                              <span className={`material-symbols-outlined text-xs font-black ${isCompleted ? 'text-white' : 'text-transparent group-hover/check:text-white'}`}>check</span>
                            </button>
                          </div>
                        </Link>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Weekly Activity Arc</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Behavioral Attendance</p>
                </div>
                <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-full">Automated</span>
              </div>
              
              <div className="grid grid-cols-7 gap-4">
                {getWeeklyData().map((day, i) => (
                  <div key={i} className="flex flex-col items-center gap-3">
                    <div className="relative group w-full pt-[100%]">
                      <div className={`absolute inset-0 rounded-2xl transition-all duration-500 flex items-center justify-center shadow-sm border ${
                        day.active 
                          ? 'bg-emerald-500 border-emerald-400 shadow-emerald-500/20 rotate-3 group-hover:rotate-0' 
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-800'
                      }`}>
                        {day.active && (
                          <span className="material-symbols-outlined text-white text-lg">check</span>
                        )}
                        
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-10">
                          <div className="bg-slate-900 text-white text-[10px] font-black px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl">
                            {day.count} ACTIVITIES
                          </div>
                          <div className="w-2 h-2 bg-slate-900 rotate-45 mx-auto -mt-1"></div>
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${day.active ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {day.dayName}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center justify-between border border-dashed border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Protocol Adherence</span>
                </div>
                <span className="text-sm font-black text-slate-900 dark:text-white">
                  {Math.round(getWeeklyData().reduce((acc, d) => acc + d.percentage, 0) / 7)}% AVG
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal for Add Habit */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
            <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl p-8 border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in duration-200">
              <h3 className="text-2xl font-black font-headline text-slate-900 dark:text-white mb-2">Initiate Protocol</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-8">Define a new ritual to track your personal economy.</p>
              
              <form onSubmit={handleAddHabit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Ritual Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                    placeholder="e.g. Deep Meditation"
                    value={newHabitName}
                    onChange={(e) => setNewHabitName(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Frequency Protocol</label>
                  <select 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={newHabitFrequency}
                    onChange={(e) => setNewHabitFrequency(e.target.value)}
                  >
                    <option value="daily">Daily Synchronized</option>
                    <option value="weekly">Weekly Iteration</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Classification</label>
                  <select 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={newHabitCategory}
                    onChange={(e) => setNewHabitCategory(e.target.value)}
                  >
                    <option value="Health">Health & Bio-Logic</option>
                    <option value="Code">Neural Development (Code)</option>
                    <option value="Mind">Psychological Core (Mind)</option>
                    <option value="Wealth">Economic Protocol (Wealth)</option>
                  </select>
                </div>
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 text-sm font-black text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest">Cancel</button>
                  <button type="submit" className="flex-1 py-4 bg-emerald-600 text-white rounded-xl font-black text-sm shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-[0.98] uppercase tracking-widest">Deploy Ritual</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal for Edit Habit */}
        {isEditModalOpen && editingHabit && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsEditModalOpen(false)}></div>
            <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl p-8 border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in duration-200">
              <h3 className="text-2xl font-black font-headline text-slate-900 dark:text-white mb-2">Modify Protocol</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-8">Update your ritual parameters for optimal performance.</p>
              
              <form onSubmit={handleEditHabit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Ritual Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={editingHabit.name}
                    onChange={(e) => setEditingHabit({...editingHabit, name: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Classification</label>
                  <select 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={editingHabit.category}
                    onChange={(e) => setEditingHabit({...editingHabit, category: e.target.value})}
                  >
                    <option value="Health">Health & Bio-Logic</option>
                    <option value="Code">Neural Development (Code)</option>
                    <option value="Mind">Psychological Core (Mind)</option>
                    <option value="Wealth">Economic Protocol (Wealth)</option>
                  </select>
                </div>
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 py-4 text-sm font-black text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest">Cancel</button>
                  <button type="submit" className="flex-1 py-4 bg-emerald-600 text-white rounded-xl font-black text-sm shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-[0.98] uppercase tracking-widest">Update Ritual</button>
                </div>
              </form>
            </div>
          </div>
        )}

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

export default Dashboard;
