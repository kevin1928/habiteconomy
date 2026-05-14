import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const CommunityHub = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [friends, setFriends] = useState([]);
  const [friendRequests, setFriendRequests] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [discoveryChallenges, setDiscoveryChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newChallenge, setNewChallenge] = useState({ title: '', description: '', duration: 7, type: 'workout', inviteFriendId: '' });

  const API_BASE = 'http://localhost:5000';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }
        const config = { headers: { Authorization: `Bearer ${token}` } };
        
        const [friendsRes, requestsRes, challengesRes, discoveryRes, userRes] = await Promise.all([
          axios.get(`${API_BASE}/api/users/friends`, config),
          axios.get(`${API_BASE}/api/users/friend-requests`, config),
          axios.get(`${API_BASE}/api/challenges`, config),
          axios.get(`${API_BASE}/api/challenges/discovery`, config),
          axios.get(`${API_BASE}/api/users/me`, config)
        ]);
        
        setFriends(friendsRes.data);
        setFriendRequests(requestsRes.data);
        setChallenges(challengesRes.data);
        setDiscoveryChallenges(discoveryRes.data);
        setUser(userRes.data);
        localStorage.setItem('user', JSON.stringify(userRes.data));
      } catch (err) {
        console.error('Failed to fetch data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery) return;
    setIsSearching(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_BASE}/api/users/leaderboard`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const results = response.data.filter(u => 
        u._id !== user._id && 
        !friends.some(f => f._id === u._id) &&
        u.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
    } catch (err) {
      console.error('Search failed', err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSendRequest = async (friendId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_BASE}/api/users/send-friend-request`, { friendId }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Friend request sent!');
      setSearchResults(prev => prev.filter(u => u._id !== friendId));
    } catch (err) {
      console.error('Failed to send request', err);
      alert(err.response?.data?.message || 'Failed to send request');
    }
  };

  const handleAcceptRequest = async (friendId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_BASE}/api/users/accept-friend-request`, { friendId }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Refresh friends and requests
      const [friendsRes, requestsRes] = await Promise.all([
        axios.get(`${API_BASE}/api/users/friends`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API_BASE}/api/users/friend-requests`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setFriends(friendsRes.data);
      setFriendRequests(requestsRes.data);
    } catch (err) {
      console.error('Failed to accept request', err);
    }
  };

  const handleDeclineRequest = async (friendId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_BASE}/api/users/decline-friend-request`, { friendId }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFriendRequests(friendRequests.filter(r => r._id !== friendId));
    } catch (err) {
      console.error('Failed to decline request', err);
    }
  };

  const handleCreateChallenge = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE}/api/challenges`, newChallenge, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setChallenges([...challenges, response.data]);
      setShowCreateModal(false);
      setNewChallenge({ title: '', description: '', duration: 7, type: 'workout', inviteFriendId: '' });
    } catch (err) {
      console.error('Failed to create challenge', err);
    }
  };

  const handleJoinChallenge = async (challengeId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE}/api/challenges/${challengeId}/join`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setChallenges([...challenges, response.data]);
      setDiscoveryChallenges(discoveryChallenges.filter(c => c._id !== challengeId));
    } catch (err) {
      console.error('Failed to join challenge', err);
    }
  };

  const handleAcceptInvite = async (challengeId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE}/api/challenges/${challengeId}/accept`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Update challenges list: find the one and update it
      setChallenges(challenges.map(c => c._id === challengeId ? response.data : c));
    } catch (err) {
      console.error('Failed to accept invite', err);
    }
  };

  const handleCompleteTask = async (challengeId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE}/api/challenges/${challengeId}/complete`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setChallenges(challenges.map(c => c._id === challengeId ? response.data : c));
      
      // Refresh user data to show updated streak
      const userRes = await axios.get(`${API_BASE}/api/users/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(userRes.data);
      localStorage.setItem('user', JSON.stringify(userRes.data));
      
      alert('Mission segment completed! Your streak has increased.');
    } catch (err) {
      console.error('Failed to complete task', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-[#f8fafb] dark:bg-slate-950">
      <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const invitations = challenges.filter(c => c.invitedParticipants.some(p => p._id === user._id));
  const activeMissions = challenges.filter(c => c.participants.some(p => p._id === user._id));

  return (
    <div className="flex min-h-screen bg-[#f8fafb] dark:bg-slate-950 transition-colors duration-300 font-['Inter']">
      {/* Create Challenge Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowCreateModal(false)}></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl p-8 border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white font-headline">Forge Mission</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateChallenge} className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Objective Title</label>
                <input 
                  required
                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                  placeholder="e.g., 7-Day Morning Run"
                  value={newChallenge.title}
                  onChange={e => setNewChallenge({...newChallenge, title: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mission Protocol</label>
                <textarea 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                  placeholder="Describe the objective..."
                  value={newChallenge.description}
                  onChange={e => setNewChallenge({...newChallenge, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Duration (Days)</label>
                  <input 
                    type="number"
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={newChallenge.duration}
                    onChange={e => setNewChallenge({...newChallenge, duration: parseInt(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                  <select 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={newChallenge.type}
                    onChange={e => setNewChallenge({...newChallenge, type: e.target.value})}
                  >
                    <option value="workout">Health</option>
                    <option value="meditation">Mind</option>
                    <option value="reading">Learning</option>
                    <option value="coding">Code</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Invite Friend (Optional)</label>
                <select 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 transition-all"
                  value={newChallenge.inviteFriendId}
                  onChange={e => setNewChallenge({...newChallenge, inviteFriendId: e.target.value})}
                >
                  <option value="">No Invite</option>
                  {friends.map(f => (
                    <option key={f._id} value={f._id}>{f.name}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="w-full bg-emerald-600 text-white py-4 rounded-xl font-black text-sm shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-[0.98] uppercase tracking-widest mt-4">
                DEPLOY MISSION
              </button>
            </form>
          </div>
        </div>
      )}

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
          <Link to="/community" className="flex items-center gap-3 px-4 py-3 text-emerald-700 dark:text-emerald-400 font-bold border-r-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 transition-all duration-150 active:scale-95">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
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
        </nav>
        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <button onClick={() => setShowCreateModal(true)} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
            New Mission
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
            <form onSubmit={handleSearch} className="relative w-full max-w-xs">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-sm">search</span>
              <input 
                className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-emerald-500/20 placeholder-slate-400 dark:placeholder-slate-500 dark:text-white font-medium transition-all" 
                placeholder="Search practitioners..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 rounded-full border border-emerald-100/50 dark:border-emerald-500/20">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-sm">monetization_on</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold font-headline text-sm tracking-tight">{user?.coins || 0} HC</span>
            </div>
            <div className="flex items-center gap-4 text-slate-400">
              <Link to="/notifications" className="hover:text-emerald-500 transition-all relative flex items-center">
                <span className="material-symbols-outlined">notifications</span>
                {invitations.length > 0 && (
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                )}
              </Link>
              <div className="flex items-center gap-2 px-4 py-1.5 bg-amber-50 dark:bg-amber-500/10 rounded-full border border-amber-100/50 dark:border-amber-500/20">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-sm">local_fire_department</span>
                <span className="text-amber-700 dark:text-amber-400 font-bold font-headline text-sm tracking-tight">{user?.currentOverallStreak || 0}</span>
              </div>
              <Link to="/profile" className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden ml-2 ring-2 ring-emerald-500/10 border border-white dark:border-slate-800 block cursor-pointer">
                <img className="w-full h-full object-cover" src={user?.avatar || "https://avatar.iran.liara.run/public"} alt="avatar" />
              </Link>
            </div>
          </div>
        </header>

        {/* Community Content */}
        <div className="p-8 max-w-7xl mx-auto space-y-12 flex-grow">
          {/* Welcome Header */}
          <section>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600/70 mb-2 block font-headline">Status: Connectivity Active</span>
            <h2 className="text-4xl font-black font-headline tracking-tight text-slate-900 dark:text-white transition-colors">Synergy Core</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium max-w-md">Collaborate and compete with fellow high-performers.</p>
          </section>

          {/* Pending Invitations & Friend Requests */}
          {(invitations.length > 0 || friendRequests.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {invitations.length > 0 && (
                <section className="bg-emerald-600 dark:bg-emerald-700 rounded-3xl p-8 text-white shadow-xl shadow-emerald-600/20">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="material-symbols-outlined">mail</span>
                    <h3 className="text-xl font-black font-headline uppercase tracking-tight">Mission Briefings</h3>
                  </div>
                  <div className="space-y-4">
                    {invitations.map(invite => (
                      <div key={invite._id} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                        <div className="flex items-center gap-3 mb-4">
                          <img src={invite.creator?.avatar || "https://avatar.iran.liara.run/public"} className="w-10 h-10 rounded-full border-2 border-white/50" />
                          <div>
                            <p className="text-sm font-bold">{invite.creator?.name}</p>
                            <p className="text-[10px] opacity-70 uppercase tracking-widest">Invited you</p>
                          </div>
                        </div>
                        <h4 className="text-lg font-black mb-1">{invite.title}</h4>
                        <div className="flex gap-2 mt-4">
                          <button onClick={() => handleAcceptInvite(invite._id)} className="flex-1 bg-white text-emerald-700 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-50 transition-all">Accept</button>
                          <button onClick={() => handleDeclineInvite(invite._id)} className="flex-1 bg-white/10 text-white py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-all border border-white/20">Decline</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {friendRequests.length > 0 && (
                <section className="bg-slate-900 dark:bg-slate-800 rounded-3xl p-8 text-white shadow-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="material-symbols-outlined text-emerald-400">person_add</span>
                    <h3 className="text-xl font-black font-headline uppercase tracking-tight">Incoming Uplinks</h3>
                  </div>
                  <div className="space-y-4">
                    {friendRequests.map(request => (
                      <div key={request._id} className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10">
                        <div className="flex items-center gap-3">
                          <img src={request.avatar || "https://avatar.iran.liara.run/public"} className="w-10 h-10 rounded-xl object-cover" />
                          <div>
                            <p className="text-sm font-bold">{request.name}</p>
                            <p className="text-[10px] opacity-60 uppercase tracking-widest">LVL {request.level}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => handleAcceptRequest(request._id)} className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition-all"><span className="material-symbols-outlined text-sm">check</span></button>
                          <button onClick={() => handleDeclineRequest(request._id)} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-500/30 transition-all"><span className="material-symbols-outlined text-sm">close</span></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Active Missions & Friends */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Challenges Section */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Deployment Sector</h3>
                  <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-full">{activeMissions.length} Active Missions</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeMissions.length === 0 ? (
                    <div className="col-span-full py-16 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl">
                      <span className="material-symbols-outlined text-slate-200 dark:text-slate-700 text-4xl mb-4">military_tech</span>
                      <p className="text-slate-400 dark:text-slate-600 text-sm font-bold uppercase tracking-widest">No Active Missions</p>
                    </div>
                  ) : (
                    activeMissions.map(mission => (
                      <div key={mission._id} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group overflow-hidden">
                        <div className="flex justify-between items-start mb-6">
                          <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-md">{mission.type}</span>
                          <div className="flex -space-x-3">
                            {mission.participants.slice(0, 3).map(p => (
                              <img key={p._id} src={p.avatar || "https://avatar.iran.liara.run/public"} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 object-cover" title={p.name} />
                            ))}
                            {mission.participants.length > 3 && (
                              <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-[10px] flex items-center justify-center font-bold border-2 border-white dark:border-slate-800">+{mission.participants.length - 3}</div>
                            )}
                          </div>
                        </div>
                        <h4 className="text-xl font-black text-slate-900 dark:text-white mb-1 group-hover:text-emerald-600 transition-colors">{mission.title}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-2 mb-6">{mission.description}</p>
                        
                          <div className="space-y-4">
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                              <span>Sector Progress</span>
                              <span className={mission.completedParticipants?.includes(user._id) ? "text-emerald-600" : "text-amber-500"}>
                                {mission.completedParticipants?.includes(user._id) ? "Segment Verified" : "Awaiting Protocol"}
                              </span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-emerald-500 rounded-full transition-all duration-1000" 
                                style={{ width: `${(mission.completedParticipants?.length / mission.participants?.length) * 100}%` }}
                              ></div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <span className="material-symbols-outlined text-xs">group</span>
                                {mission.completedParticipants?.length || 0}/{mission.participants?.length} Synchronized
                              </div>
                              {!mission.completedParticipants?.includes(user._id) && (
                                <button 
                                  onClick={() => handleCompleteTask(mission._id)}
                                  className="bg-emerald-600 text-white px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
                                >
                                  Complete Segment
                                </button>
                              )}
                            </div>
                          </div>
                      </div>
                    ))
                  )}
                </div>
              </section>

              {/* Friends Section */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Active Synergies</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {friends.length === 0 ? (
                    <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl">
                      <span className="material-symbols-outlined text-slate-200 dark:text-slate-700 text-4xl mb-4">person_search</span>
                      <p className="text-slate-400 dark:text-slate-600 text-sm font-bold uppercase tracking-widest">No Connections Located</p>
                    </div>
                  ) : (
                    friends.map(friend => (
                      <div key={friend._id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex items-center justify-between shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <img 
                              className="w-14 h-14 rounded-2xl border-2 border-emerald-500 object-cover shadow-lg shadow-emerald-500/10" 
                              src={friend.avatar || "https://avatar.iran.liara.run/public"} 
                              alt={friend.name}
                            />
                            <div className="absolute -bottom-2 -right-2 bg-emerald-600 text-white text-[10px] font-black px-2 py-1 rounded-lg border-2 border-white dark:border-slate-900">LVL {friend.level}</div>
                          </div>
                          <div>
                            <h4 className="font-black text-slate-900 dark:text-white text-lg">{friend.name}</h4>
                            <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">Uplink Active</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-emerald-600 font-black text-3xl leading-none font-headline">{friend.currentOverallStreak || 0}</div>
                          <div className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Streak</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>

            {/* Sidebar Content */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Sector Scanner */}
              <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <h3 className="text-xl font-black font-headline text-slate-900 dark:text-white tracking-tight mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-600">radar</span>
                  Sector Scanner
                </h3>
                <div className="space-y-4">
                  {isSearching ? (
                    <div className="flex flex-col items-center py-8 gap-4">
                      <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Scanning...</span>
                    </div>
                  ) : searchResults.length === 0 ? (
                    <div className="text-xs text-slate-400 font-bold leading-relaxed italic">
                      Initialize search in the global uplink to locate practitioners in your sector.
                    </div>
                  ) : (
                    searchResults.map(result => (
                      <div key={result._id} className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-transparent hover:border-emerald-500/20 transition-all">
                        <img 
                          className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 object-cover shadow-sm" 
                          src={result.avatar || "https://avatar.iran.liara.run/public"} 
                          alt={result.name}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-black text-slate-900 dark:text-white truncate">{result.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold">LVL {result.level}</p>
                        </div>
                        <button 
                          onClick={() => handleSendRequest(result._id)}
                          className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-emerald-600/20"
                        >
                          <span className="material-symbols-outlined text-sm">person_add</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </section>

            </aside>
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
              <Link className="text-slate-400 hover:text-emerald-600 transition-colors" to="/support">Support</Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default CommunityHub;
