import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Moon, Sun, BookOpen, Code, FileText, Award, Trophy, User, 
  Home as HomeIcon, LayoutDashboard, Briefcase, Activity, CheckCircle, Bell, LogOut, Compass
} from 'lucide-react';
import { UserProfile, ProgressState } from './types';

// Importing child subviews
import HomeView from './components/HomeView';
import AuthView from './components/AuthView';
import DashboardView from './components/DashboardView';
import AptitudeView from './components/AptitudeView';
import CodingView from './components/CodingView';
import ResumeView from './components/ResumeView';
import CompaniesView from './components/CompaniesView';
import InterviewView from './components/InterviewView';
import ProfileProgressView from './components/ProfileProgressView';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export default function App() {
  const [activeView, setActiveView] = useState<string>('home');
  const [darkTheme, setDarkTheme] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [searchCompanyQuery, setSearchCompanyQuery] = useState<string>('');

  // Initial user state (representing a signed-out or remembered student)
  const [user, setUser] = useState<UserProfile>({
    name: 'Guest Student',
    collegeName: '',
    department: '',
    year: '',
    email: '',
    isLoggedIn: false,
    badges: [],
    achievements: [],
    leaderboardRank: 0
  });

  // Dynamic Progress state
  const [progress, setProgress] = useState<ProgressState>({
    completedAptitudeIds: [],
    solvedCodingProblemIds: [],
    resumeCreated: false,
    interviewsRead: [],
    todayGoalCompleted: false
  });

  // Load theme and auth session from localStorage on startup
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme_preference');
    if (savedTheme === 'dark') {
      setDarkTheme(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkTheme(false);
      document.documentElement.classList.remove('dark');
    }

    const savedAuth = localStorage.getItem('placement_session');
    if (savedAuth) {
      try {
        const parsedAuth = JSON.parse(savedAuth);
        setUser(parsedAuth.user);
        setProgress(parsedAuth.progress);
        setActiveView('dashboard');
      } catch (e) {
        localStorage.removeItem('placement_session');
      }
    }
  }, []);

  // Sync theme toggle with root document element
  const toggleDarkTheme = () => {
    const newVal = !darkTheme;
    setDarkTheme(newVal);
    if (newVal) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme_preference', 'dark');
      showToast('Dark Mode Enabled', 'info');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme_preference', 'light');
      showToast('Light Mode Enabled', 'info');
    }
  };

  // Toast notifier triggers
  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Automatically clear toast after 3.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const handleAuthSuccess = (profile: UserProfile) => {
    setUser(profile);
    const initialProgress = {
      completedAptitudeIds: [],
      solvedCodingProblemIds: [],
      resumeCreated: false,
      interviewsRead: [],
      todayGoalCompleted: false
    };
    setProgress(initialProgress);
    setActiveView('dashboard');
    
    // Persist session
    localStorage.setItem('placement_session', JSON.stringify({ user: profile, progress: initialProgress }));
  };

  const handleLogout = () => {
    const loggedOutUser: UserProfile = {
      name: 'Guest Student',
      collegeName: '',
      department: '',
      year: '',
      email: '',
      isLoggedIn: false,
      badges: [],
      achievements: [],
      leaderboardRank: 0
    };
    setUser(loggedOutUser);
    setProgress({
      completedAptitudeIds: [],
      solvedCodingProblemIds: [],
      resumeCreated: false,
      interviewsRead: [],
      todayGoalCompleted: false
    });
    localStorage.removeItem('placement_session');
    setActiveView('home');
    showToast('Signed out of preparation workspace.', 'info');
  };

  // Complete aptitude quiz questions
  const completeAptitudeQuestion = (qId: string) => {
    if (!progress.completedAptitudeIds.includes(qId)) {
      const updated = {
        ...progress,
        completedAptitudeIds: [...progress.completedAptitudeIds, qId]
      };
      setProgress(updated);
      
      // Update session storage
      if (user.isLoggedIn) {
        localStorage.setItem('placement_session', JSON.stringify({ user, progress: updated }));
      }
    }
  };

  // Solve a coding problem task
  const solveCodingProblem = (pId: string) => {
    if (!progress.solvedCodingProblemIds.includes(pId)) {
      const updated = {
        ...progress,
        solvedCodingProblemIds: [...progress.solvedCodingProblemIds, pId]
      };
      setProgress(updated);
      
      if (user.isLoggedIn) {
        localStorage.setItem('placement_session', JSON.stringify({ user, progress: updated }));
      }
    }
  };

  // Build standard resume check
  const setResumeCreatedStatus = () => {
    if (!progress.resumeCreated) {
      const updated = {
        ...progress,
        resumeCreated: true
      };
      setProgress(updated);
      
      if (user.isLoggedIn) {
        localStorage.setItem('placement_session', JSON.stringify({ user, progress: updated }));
      }
    }
  };

  // Mark interview diaries as read
  const markInterviewAsRead = (id: string) => {
    if (!progress.interviewsRead.includes(id)) {
      const updated = {
        ...progress,
        interviewsRead: [...progress.interviewsRead, id]
      };
      setProgress(updated);
      
      if (user.isLoggedIn) {
        localStorage.setItem('placement_session', JSON.stringify({ user, progress: updated }));
      }
    }
  };

  // Access controller guard for restricted views
  const navigateToView = (viewName: string) => {
    setMobileMenuOpen(false);

    // Guard user dashboard tabs
    const restrictedTabs = ['dashboard', 'resume', 'progress', 'profile'];
    if (restrictedTabs.includes(viewName) && !user.isLoggedIn) {
      showToast('Authentication Required. Please Sign In first.', 'error');
      setActiveView('login');
      return;
    }

    setActiveView(viewName);
    setSearchCompanyQuery('');
  };

  // Router dispatcher
  const renderCurrentView = () => {
    switch (activeView) {
      case 'home':
        return (
          <HomeView 
            onNavigate={navigateToView} 
            isLoggedIn={user.isLoggedIn} 
            onSearchCompany={(q) => setSearchCompanyQuery(q)} 
          />
        );
      case 'login':
        return (
          <AuthView 
            initialMode="login" 
            onAuthSuccess={handleAuthSuccess} 
            showToast={showToast} 
          />
        );
      case 'register':
        return (
          <AuthView 
            initialMode="register" 
            onAuthSuccess={handleAuthSuccess} 
            showToast={showToast} 
          />
        );
      case 'dashboard':
        return (
          <DashboardView 
            user={user} 
            progress={progress} 
            onNavigate={navigateToView} 
            showToast={showToast} 
          />
        );
      case 'aptitude':
        return (
          <AptitudeView 
            completedIds={progress.completedAptitudeIds} 
            onCompleteQuestion={completeAptitudeQuestion} 
            showToast={showToast} 
          />
        );
      case 'coding':
        return (
          <CodingView 
            solvedProblemIds={progress.solvedCodingProblemIds} 
            onSolveProblem={solveCodingProblem} 
            showToast={showToast} 
          />
        );
      case 'resume':
        return (
          <ResumeView 
            resumeCreated={progress.resumeCreated} 
            onSetResumeCreated={setResumeCreatedStatus} 
            showToast={showToast} 
          />
        );
      case 'companies':
        return (
          <CompaniesView 
            initialSearchQuery={searchCompanyQuery} 
            onNavigateToAptitude={() => navigateToView('aptitude')} 
            onNavigateToCoding={() => navigateToView('coding')} 
            showToast={showToast} 
          />
        );
      case 'interviews':
        return (
          <InterviewView 
            readIds={progress.interviewsRead} 
            onMarkRead={markInterviewAsRead} 
            showToast={showToast} 
          />
        );
      case 'progress':
      case 'profile':
        return (
          <ProfileProgressView 
            user={user} 
            progress={progress} 
            onLogout={handleLogout} 
            showToast={showToast} 
          />
        );
      default:
        return (
          <HomeView 
            onNavigate={navigateToView} 
            isLoggedIn={user.isLoggedIn} 
            onSearchCompany={(q) => setSearchCompanyQuery(q)} 
          />
        );
    }
  };

  const navLinks = [
    { view: 'home', label: 'Home', icon: HomeIcon, public: true },
    { view: 'companies', label: 'Company Prep', icon: Briefcase, public: true },
    { view: 'aptitude', label: 'Aptitude Prep', icon: BookOpen, public: true },
    { view: 'coding', label: 'Coding Practice', icon: Code, public: true },
    { view: 'interviews', label: 'Interview Diaries', icon: Trophy, public: true },
    { view: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, public: false },
    { view: 'resume', label: 'Resume Builder', icon: FileText, public: false },
    { view: 'profile', label: 'Profile & Progress', icon: User, public: false }
  ];

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      darkTheme ? 'bg-[#0F172A] text-slate-100' : 'bg-[#F8FAFC] text-slate-800'
    }`}>
      
      {/* Toast Overlay */}
      <div className="fixed top-5 right-5 z-50 space-y-3 max-w-sm pointer-events-none print:hidden">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-xl shadow-lg border text-xs font-bold flex items-center gap-3 animate-fade-in pointer-events-auto ${
              toast.type === 'success' 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/90 dark:text-emerald-300 dark:border-emerald-800'
                : toast.type === 'error'
                ? 'bg-red-50 text-red-800 border-red-200 dark:bg-red-950/90 dark:text-red-300 dark:border-red-800'
                : 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/90 dark:text-blue-300 dark:border-blue-800'
            }`}
          >
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md transition-colors print:hidden shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => navigateToView('home')}
            className="flex items-center gap-2 text-left cursor-pointer hover:opacity-90"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/10">
              <Compass className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white block leading-none">
                PREPPORTAL
              </span>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase">
                Placement Prep
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              // Hide restricted tabs if logged out
              if (!link.public && !user.isLoggedIn) return null;
              
              const isActive = activeView === link.view;
              return (
                <button
                  key={link.view}
                  onClick={() => navigateToView(link.view)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-sm font-extrabold' 
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Header: Theme & Auth */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Dark mode trigger */}
            <button
              onClick={toggleDarkTheme}
              title="Toggle theme mode"
              className="p-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl transition cursor-pointer"
            >
              {darkTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {user.isLoggedIn ? (
              <div className="flex items-center gap-3">
                {/* Minimal User indicator */}
                <button
                  onClick={() => navigateToView('profile')}
                  className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 hover:opacity-90 pl-2.5 pr-4 py-1.5 rounded-xl transition text-left cursor-pointer border border-slate-100 dark:border-slate-800/40 shadow-sm"
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                    {user.name.charAt(0)}
                  </div>
                  <div className="truncate max-w-[100px]">
                    <span className="text-[10px] font-bold text-slate-900 dark:text-white block truncate leading-none">
                      {user.name}
                    </span>
                    <span className="text-[8px] text-slate-400 font-semibold uppercase font-mono tracking-wider">
                      {user.year}
                    </span>
                  </div>
                </button>

                <button
                  onClick={handleLogout}
                  title="Sign Out Workspace"
                  className="p-2.5 text-red-500 bg-red-50 dark:bg-red-950/20 hover:bg-red-100/50 dark:hover:bg-red-950/40 rounded-xl transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateToView('login')}
                  className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl transition cursor-pointer"
                >
                  Student Sign In
                </button>
                <button
                  onClick={() => navigateToView('register')}
                  className="px-4 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md shadow-blue-500/10 transition cursor-pointer"
                >
                  Register Now
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleDarkTheme}
              className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg transition"
            >
              {darkTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm print:hidden" onClick={() => setMobileMenuOpen(false)}>
          <div 
            className="fixed top-16 left-0 right-0 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/80 p-6 flex flex-col gap-3 shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {navLinks.map((link) => {
              if (!link.public && !user.isLoggedIn) return null;
              
              const isActive = activeView === link.view;
              return (
                <button
                  key={link.view}
                  onClick={() => navigateToView(link.view)}
                  className={`w-full p-3 rounded-xl text-xs font-bold text-left flex items-center gap-3 transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950'
                  }`}
                >
                  <link.icon className="w-4 h-4 shrink-0" />
                  {link.label}
                </button>
              );
            })}

            <div className="border-t border-slate-100 dark:border-slate-800/60 pt-3 mt-1 flex flex-col gap-2">
              {user.isLoggedIn ? (
                <>
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl flex items-center gap-3 text-left">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-950 dark:text-white leading-none">{user.name}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2.5 bg-red-50 text-red-600 hover:bg-red-100/50 dark:bg-red-950/10 dark:text-red-400 font-bold text-xs rounded-xl transition text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out Workspace
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => navigateToView('login')}
                    className="py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-xl transition border border-slate-200/50 dark:border-slate-800 cursor-pointer text-center"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => navigateToView('register')}
                    className="py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md shadow-blue-500/10 transition cursor-pointer text-center"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Container Stage wrapper */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {renderCurrentView()}
      </main>

      {/* Institutional Placement Footer */}
      <footer className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0F172A] py-12 transition-colors print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-left text-xs text-slate-500 dark:text-slate-400">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
                P
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">Placement Preparation Portal</span>
            </div>
            <p className="leading-relaxed max-w-sm">
              The premier campus hiring support system. Equipping students to scale aptitude thresholds, dynamic technical interview panels, and coding constraints.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white font-mono text-[10px] tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-1.5 font-medium">
              <li><button onClick={() => navigateToView('home')} className="hover:text-blue-600 transition">Portal Home</button></li>
              <li><button onClick={() => navigateToView('companies')} className="hover:text-blue-600 transition">Explore Companies</button></li>
              <li><button onClick={() => navigateToView('aptitude')} className="hover:text-blue-600 transition">Practice Aptitude</button></li>
              <li><button onClick={() => navigateToView('coding')} className="hover:text-blue-600 transition">Sandbox Compilers</button></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white font-mono text-[10px] tracking-widest uppercase">Institutional Support</h4>
            <p className="leading-relaxed">
              Are you a College Training & Placement Officer (TPO)? Custom portal features such as bulk test exports, live dashboard monitors, and test builders are fully customizable.
            </p>
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded text-[9px] font-bold">
                TPO VERIFIED
              </span>
              <span className="px-2 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded text-[9px] font-bold">
                AICTE ALIGNED
              </span>
            </div>
          </div>

        </div>

        {/* Legal copyright line */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-100 dark:border-slate-800 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-400">
          <p>© 2026 Placement Preparation Portal. Built for engineering institutions and campus recruitment excellence.</p>
          <div className="flex gap-4">
            <a href="#about-contact" className="hover:underline">Privacy Policy</a>
            <a href="#about-contact" className="hover:underline">Terms of Training</a>
            <a href="#about-contact" className="hover:underline">Contact Support</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
