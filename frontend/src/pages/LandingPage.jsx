import { Link } from 'react-router-dom';
import LandingNavbar from '../components/LandingNavbar';
import LandingFooter from '../components/LandingFooter';

const LandingPage = () => {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* TopNavBar */}
      <LandingNavbar />

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[870px] flex items-center justify-center px-6 hero-gradient overflow-hidden">
          <div className="max-w-5xl mx-auto text-center z-10">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-primary-container/10 text-primary rounded-full font-label">
              Gamify Your Discipline
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface mb-8 leading-[1.1]">
              Master Your Habits,<br />
              <span className="text-primary">Build Your Economy</span>
            </h1>
            <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-10 leading-relaxed font-body">
              Transform your daily routines into digital assets. Earn XP, collect HabitCoins, and compete in a global economy powered by your own consistency.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link to="/register" className="w-full md:w-auto px-8 py-4 bg-emerald-500 text-white rounded-xl font-bold text-lg shadow-xl shadow-emerald-500/20 hover:-translate-y-1 transition-all duration-300">
                Get Started for Free
              </Link>
            </div>
          </div>
          {/* Abstract Floating Elements */}
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[120%] h-64 bg-surface-container-low/50 blur-3xl -z-10 rounded-[100%]"></div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="p-8">
                <div className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface mb-2">50k+</div>
                <div className="text-sm uppercase tracking-widest font-label font-bold text-secondary/60">Active Users</div>
              </div>
              <div className="p-8 border-y md:border-y-0 md:border-x border-outline-variant/20">
                <div className="text-4xl md:text-5xl font-headline font-extrabold text-primary mb-2">1M+</div>
                <div className="text-sm uppercase tracking-widest font-label font-bold text-secondary/60">Habits Tracked</div>
              </div>
              <div className="p-8">
                <div className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface mb-2">4.9/5</div>
                <div className="text-sm uppercase tracking-widest font-label font-bold text-secondary/60">User Rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-4">Engineered for Consistency</h2>
              <p className="text-secondary max-w-xl mx-auto">The Habit Economy is built on core psychological principles of gamification to keep you moving forward.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group p-10 bg-surface-container-lowest rounded-3xl transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl bg-primary-container/10 flex items-center justify-center mb-8 group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors duration-500">
                  <span className="material-symbols-outlined text-3xl">paid</span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">Earn HabitCoins</h3>
                <p className="text-secondary leading-relaxed">Every positive action generates currency. Use your earnings to unlock premium themes, avatars, and real-world partner rewards.</p>
              </div>
              <div className="group p-10 bg-surface-container-lowest rounded-3xl transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl bg-primary-container/10 flex items-center justify-center mb-8 group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors duration-500">
                  <span className="material-symbols-outlined text-3xl">trending_up</span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">Level Up with XP</h3>
                <p className="text-secondary leading-relaxed">Watch your character evolve as you maintain streaks. Unlock new tiers of productivity and gain access to exclusive governance features.</p>
              </div>
              <div className="group p-10 bg-surface-container-lowest rounded-3xl transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl bg-primary-container/10 flex items-center justify-center mb-8 group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors duration-500">
                  <span className="material-symbols-outlined text-3xl">leaderboard</span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">Climb the Leaderboards</h3>
                <p className="text-secondary leading-relaxed">Compete with friends or the global community. Join weekly leagues and see where your discipline ranks against the world's elite.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-20">
              <div className="w-full md:w-1/2">
                <div className="relative rounded-3xl overflow-hidden aspect-square bg-surface-container-low shadow-inner">
                  <img alt="User Interface" className="w-full h-full object-cover mix-blend-multiply opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTOC7cdlLk3iBmIEgN710ALQGQJmmd0SIiw7qgEjKgKi6W34-ex3QxJRV30bY5MK7Qno8RxUDMracvlJ0c8pL8CzxcgV6gvfZ3ddYM5-bcAUiCq38SLRJA-cjxzhnOdtcxSxjKvijbrtKAoieSV_P56qK1eQP2l-Jj9V6PzGpA2m3c3zwsJJOxA_ISfSsVtEnGJf8aDR1Ay3G06p9zzfO0Yhz0ZCFfxhvOJejNllahIYwH3Ihwg0MWhDm9Nko9xqvA84u_h2cNRQ" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <h2 className="font-headline text-4xl font-bold mb-12">The Path to Mastery</h2>
                <div className="space-y-12">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full border border-primary flex items-center justify-center font-headline font-bold text-primary">01</div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Set Goals</h4>
                      <p className="text-secondary">Define your habits, from morning meditation to evening reading. Customize your difficulty settings.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full border border-primary flex items-center justify-center font-headline font-bold text-primary">02</div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Stay Consistent</h4>
                      <p className="text-secondary">Log your progress daily. Our smart notifications ensure you never miss a beat in your routine.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full border border-primary flex items-center justify-center font-headline font-bold text-primary">03</div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Earn Rewards</h4>
                      <p className="text-secondary">Receive HabitCoins and XP instantly. Watch your digital fortune grow alongside your actual discipline.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 px-6">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-on-surface py-20 px-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-primary opacity-5"></div>
            <div className="relative z-10">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-white mb-6">Ready to start your economy?</h2>
              <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">Join thousands of others gamifying their productivity and building a life of purpose, one habit at a time.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register" className="w-full sm:w-auto px-10 py-5 bg-emerald-500 text-white rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-lg shadow-emerald-500/20 text-center">
                  Join for Free Now
                </Link>
                <Link to="/pricing" className="w-full sm:w-auto px-10 py-5 bg-white/10 text-white rounded-2xl font-bold text-xl hover:bg-white/20 transition-colors backdrop-blur-sm text-center">
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />

    </div>
  );
};

export default LandingPage;
