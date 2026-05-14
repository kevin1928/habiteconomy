import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/users/login', { email, password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="bg-[#f8fafb] min-h-screen font-body text-on-surface antialiased">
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
            <Link to="/register" className="bg-emerald-500 text-white px-5 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest hover:opacity-90 transition-all active:scale-95 duration-150 shadow-sm shadow-emerald-500/20">Sign Up</Link>
          </div>
        </div>
      </nav>

      <main className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-lg border border-outline-variant shadow-xl p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight mb-2">Welcome Back</h1>
            <p className="text-on-surface-variant font-medium">Log in to continue your habit-building journey.</p>
          </div>

          {error && <div className="mb-4 p-3 bg-error-container text-on-error-container rounded text-sm font-medium">{error}</div>}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="email">Email Address</label>
              <div className="relative">
                <input
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-outline-variant"
                  id="email"
                  name="email"
                  placeholder="name@company.com"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <span className="material-symbols-outlined absolute right-3 top-3.5 text-outline pointer-events-none">mail</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="block text-sm font-semibold text-on-surface" htmlFor="password">Password</label>
                <a className="text-sm font-medium text-primary hover:underline" href="#">Forgot password?</a>
              </div>
              <div className="relative">
                <input
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-outline-variant"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span className="material-symbols-outlined absolute right-3 top-3.5 text-outline pointer-events-none">lock</span>
              </div>
            </div>
            <div className="flex items-center">
              <input className="w-4 h-4 text-primary bg-surface-container-low border-outline rounded focus:ring-primary" id="remember" type="checkbox" />
              <label className="ml-2 text-sm font-medium text-on-surface-variant" htmlFor="remember">Remember me</label>
            </div>
            <button className="w-full py-4 bg-primary text-on-primary font-bold rounded-lg shadow-lg hover:shadow-primary/20 active:scale-[0.98] transition-all flex justify-center items-center gap-2" type="submit">
              Sign In
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-surface-container-lowest text-outline font-medium">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 px-4 py-2.5 border border-outline rounded-lg bg-surface hover:bg-surface-container transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.162-1.908 4.056-1.227 1.227-3.138 2.526-7.164 2.526-6.242 0-11.136-5.024-11.136-11.265s4.894-11.265 11.136-11.265c3.374 0 5.842 1.334 7.616 2.99l2.308-2.308C19.162.88 16.142 0 12.48 0 5.7 0 0 5.38 0 12s5.7 12 12.48 12c3.662 0 6.422-1.206 8.568-3.412 2.216-2.216 2.91-5.324 2.91-7.854 0-.766-.066-1.48-.188-2.12H12.48z"></path>
              </svg>
              <span className="text-sm font-semibold">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2.5 border border-outline rounded-lg bg-surface hover:bg-surface-container transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
              </svg>
              <span className="text-sm font-semibold">GitHub</span>
            </button>
          </div>
        </div>
        <p className="mt-8 text-on-surface-variant font-medium text-center">
          Don't have an account?
          <Link to="/register" className="text-primary font-bold hover:underline ml-1">Sign Up</Link>
        </p>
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

      {/* Decorative Elements */}
      <div className="fixed top-20 right-0 -z-10 opacity-20 pointer-events-none overflow-hidden">
        <svg fill="none" height="400" viewBox="0 0 400 400" width="400" xmlns="http://www.w3.org/2000/svg">
          <rect height="300" rx="40" stroke="#019920" strokeWidth="2" width="300" x="100" y="50"></rect>
          <circle cx="250" cy="200" r="120" stroke="#0deafc" strokeDasharray="10 10" strokeWidth="2"></circle>
          <path d="M50 350L350 50" opacity="0.5" stroke="#098f4b" strokeWidth="2"></path>
        </svg>
      </div>
      <div className="fixed bottom-0 left-0 -z-10 opacity-10 pointer-events-none">
        <div className="w-96 h-96 bg-primary-container rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Login;
