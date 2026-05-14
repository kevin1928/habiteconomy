import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.trim() !== confirmPassword.trim()) {
      setError('Passwords do not match');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/users/register', { name, email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="bg-[#f8fafb] text-on-surface min-h-screen flex flex-col font-body">
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-black text-slate-900 flex items-center gap-2 font-headline tracking-tighter">
            <span className="material-symbols-outlined text-emerald-600">account_balance_wallet</span>
            Habit Economy
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link className="text-slate-600 hover:text-emerald-500 transition-colors font-manrope text-sm font-medium tracking-tight" to="/pricing">Pricing</Link>
            {/* <Link className="text-slate-600 hover:text-emerald-500 transition-colors font-manrope text-sm font-medium tracking-tight" to="/marketplace">Marketplace</Link> */}
            <Link className="text-slate-600 hover:text-emerald-500 transition-colors font-manrope text-sm font-medium tracking-tight" to="/support">Support</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="bg-slate-900 text-white px-5 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 duration-150">Log In</Link>
          </div>
        </div>
      </nav>

      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden border border-outline-variant/30">
          {/* Visual Branding Panel */}
          <div className="hidden md:flex md:col-span-5 relative flex-col justify-between p-12 bg-primary overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAb8-au55BsY_UjqravLw7Q5QXPhdrxGDoztCjtYhyc12WESOkTfD7useVCGCG2e8leP_8IoCa77od8XAnWc-meG5fA12VcoqbUuO67VuhZkQYRJ6odRNNrS0vn-lLcM-kdWJXz1wCYvY1m0UwIvRnwnyMCXrFIsSMa36MQ6uaPUk_DpzbKkp4aNvtR-idNqykaUQvec4uT46BONqH71YWwxIBV3hHBlMLuKckpYmWHsxTkJ9uxUuzuWlCxl4HhtM-214Y7h8VjWw')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="relative z-10">
              <div className="text-on-primary text-3xl font-extrabold tracking-tight mb-4">Master Your Routine.</div>
              <p className="text-on-primary/80 text-lg leading-relaxed">Join the first ecosystem where positive habits are the primary currency of growth.</p>
            </div>
            <div className="relative z-10">
              <div className="flex -space-x-2 mb-4">
                <img alt="User 1" className="w-10 h-10 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0mXjwTrCF7sdqVSxDsrGqybu7nI6MDBtSqWONt5PPwNSvSac0kDLhF7TxilH2_-qbYqpCJ1OBYdAhc_wLZy6NH7_sN7lWrLI3fsOk6pZoTYt_9pXUFA7CXSdKdYMq96s4TkNc-m_IYKxkzAkk8c0zJcmPKh5Bo4WRlPkkStL1hsBztA6ZMEqiJkBO8ZUx33Y9H-SOTr0kr8UFHbY7XzMmtEOu2dp16_ynQtBtbKH0PtKWFKqSNQCRfgzXZ-i8s1c7ZC4BRzvCIA" />
                <img alt="User 2" className="w-10 h-10 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSDvXQX_a0k2FXdM36iVPDQjDdiBPIVTHAfMaf2RS8-fG2U313pk8_uUeI4va9eARJ4B9tdvaQ-YTVgi1CCGRQvFor9R-uAD-4PeUppZyNuNC_9drkKgSJilPHI-pwGobCKQMTUVnwpSlZGEi5_bTRrG5Xke5kgWHCC8AomobTK2KF3_s39udIlrBcqMjEnHyb9UE_-lgF94oGvyGsfYGvHnkPq1XOR8BWwk1lKIyp5FSc-1SUYMI15buwqT1FZ6xRA6MUjRyVNg" />
                <img alt="User 3" className="w-10 h-10 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4SYXCMM9pwAsbvGbt6cxSrCHwWQe4r5mpj0te905zPTDYdSZBVJ6UOdtt-8_8CiDW1oTIhXZer0HQZfsZ_JadrS9myCFDwNZoyR53Ko02z9vlewmV9akWWClOrX0kPjIOqLWxseL0KyRHiEfeAohNf3GeQvYRU8oxsXJQYxql7OIrTzahjptqnlNFlRdTn8ji0tsvZbxA4EOS1EDccx2Hcv-BHnsszBJr5wuBW3-Y0Qv6VCQXKGorXIl077L3zHrO_mp7gicXEg" />
                <div className="w-10 h-10 rounded-full border-2 border-primary bg-secondary-container flex items-center justify-center text-on-secondary-container text-xs font-bold">+12k</div>
              </div>
              <p className="text-on-primary/90 text-sm font-medium">Join 12,000+ habit builders today.</p>
            </div>
          </div>

          {/* Registration Form Panel */}
          <div className="md:col-span-7 p-8 md:p-16 bg-white flex flex-col justify-center">
            <div className="mb-8">
              <h1 className="text-3xl font-black text-on-surface mb-2 tracking-tight">Create your account</h1>
              <p className="text-outline font-body">Build your future, one habit at a time.</p>
            </div>
            
            {error && <div className="mb-4 p-3 bg-error-container text-on-error-container rounded text-sm font-medium">{error}</div>}

            {/* Social Sign Up */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button className="flex items-center justify-center gap-3 px-4 py-3 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-all active:scale-[0.98]">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                <span className="text-sm font-semibold text-on-surface">Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 px-4 py-3 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-all active:scale-[0.98]">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" fill="currentColor"></path>
                </svg>
                <span className="text-sm font-semibold text-on-surface">GitHub</span>
              </button>
            </div>

            <div className="relative flex items-center py-4 mb-4">
              <div className="flex-grow border-t border-outline-variant/50"></div>
              <span className="flex-shrink mx-4 text-outline text-xs uppercase tracking-widest font-bold">Or continue with</span>
              <div className="flex-grow border-t border-outline-variant/50"></div>
            </div>

            {/* Registration Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-tight ml-1">Full Name</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">person</span>
                  <input 
                    className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-on-surface placeholder-outline/50 transition-all" 
                    placeholder="John Doe" 
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-tight ml-1">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">mail</span>
                  <input 
                    className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-on-surface placeholder-outline/50 transition-all" 
                    placeholder="john@example.com" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-tight ml-1">Password</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">lock</span>
                    <input 
                      className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-on-surface placeholder-outline/50 transition-all" 
                      placeholder="••••••••" 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-tight ml-1">Confirm Password</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">lock_reset</span>
                    <input 
                      className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-on-surface placeholder-outline/50 transition-all" 
                      placeholder="••••••••" 
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 py-2">
                <input className="w-4 h-4 text-primary bg-surface-container focus:ring-primary border-outline-variant rounded" type="checkbox" required />
                <label className="text-sm text-on-surface-variant font-medium">I agree to the <Link className="text-primary hover:underline" to="/terms">Terms of Service</Link> and <Link className="text-primary hover:underline" to="/privacy">Privacy Policy</Link></label>
              </div>
              <button className="w-full py-4 bg-primary text-on-primary font-bold rounded-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:opacity-95 transition-all active:scale-[0.99] flex items-center justify-center gap-2 mt-4" type="submit">
                Create Account
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>
            <p className="text-center mt-8 text-on-surface-variant font-medium">
              Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </main>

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
    </div>
  );
};

export default Register;
