import React, { useState } from 'react';
import { Mail, Lock, User, GraduationCap, Calendar, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthViewProps {
  initialMode: 'login' | 'register';
  onAuthSuccess: (user: UserProfile) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function AuthView({ initialMode, onAuthSuccess, showToast }: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  
  // Login states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // Register states
  const [regName, setRegName] = useState('');
  const [regCollege, setRegCollege] = useState('');
  const [regDept, setRegDept] = useState('');
  const [regYear, setRegYear] = useState('3rd Year');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      showToast('Please fill in all credentials.', 'error');
      return;
    }

    // Try finding registered user from localStorage
    const savedUserStr = localStorage.getItem(`user_${loginEmail.toLowerCase()}`);
    if (savedUserStr) {
      const savedUser = JSON.parse(savedUserStr);
      if (savedUser.password === loginPassword) {
        const profile: UserProfile = {
          name: savedUser.name,
          collegeName: savedUser.collegeName,
          department: savedUser.department,
          year: savedUser.year,
          email: savedUser.email,
          isLoggedIn: true,
          badges: ['Early Bird Starter'],
          achievements: ['Created Profile'],
          leaderboardRank: 142
        };
        onAuthSuccess(profile);
        showToast(`Welcome back, ${profile.name}!`, 'success');
        return;
      } else {
        showToast('Invalid password. Please try again.', 'error');
        return;
      }
    }

    // Default mock credential fallback
    if (loginEmail.toLowerCase() === 'student@college.edu' && loginPassword === 'password') {
      const profile: UserProfile = {
        name: 'John Doe',
        collegeName: 'National Institute of Technology',
        department: 'Computer Science and Engineering',
        year: '3rd Year',
        email: 'student@college.edu',
        isLoggedIn: true,
        badges: ['Early Bird Starter'],
        achievements: ['Created Profile'],
        leaderboardRank: 142
      };
      onAuthSuccess(profile);
      showToast('Welcome back, John Doe!', 'success');
    } else {
      // Auto-register and login for convenience if no user exists, to keep experience seamless!
      showToast('Email not registered. Setting up a quick account for you!', 'info');
      const profile: UserProfile = {
        name: loginEmail.split('@')[0].toUpperCase(),
        collegeName: 'State Engineering University',
        department: 'Information Technology',
        year: '3rd Year',
        email: loginEmail,
        isLoggedIn: true,
        badges: ['Early Bird Starter'],
        achievements: ['Created Profile'],
        leaderboardRank: 250
      };
      onAuthSuccess(profile);
      showToast('Registration successful and logged in!', 'success');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regCollege || !regDept || !regEmail || !regPassword) {
      showToast('Please fill in all registration fields.', 'error');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }

    // Save registration details to localstorage
    const userToSave = {
      name: regName,
      collegeName: regCollege,
      department: regDept,
      year: regYear,
      email: regEmail,
      password: regPassword
    };
    localStorage.setItem(`user_${regEmail.toLowerCase()}`, JSON.stringify(userToSave));

    const profile: UserProfile = {
      name: regName,
      collegeName: regCollege,
      department: regDept,
      year: regYear,
      email: regEmail,
      isLoggedIn: true,
      badges: ['Early Bird Starter', 'Fresh Recruit'],
      achievements: ['Created Profile', 'Successfully Registered'],
      leaderboardRank: 320
    };

    onAuthSuccess(profile);
    showToast(`Account successfully registered for ${regName}!`, 'success');
  };

  return (
    <div className="max-w-md mx-auto my-6 sm:my-12" id="auth-view">
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl shadow-xl overflow-hidden text-left transition-all">
        {/* Banner */}
        <div className="p-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white relative">
          <div className="absolute right-6 top-6 opacity-10">
            <ShieldCheck className="w-24 h-24" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">
            {mode === 'login' ? 'Student Sign In' : 'Create Student Account'}
          </h2>
          <p className="text-xs text-blue-100 mt-2">
            {mode === 'login' 
              ? 'Unlock coding platforms, tests, and resume generators instantly.' 
              : 'Begin your specialized placement preparatory track today.'}
          </p>
        </div>

        <div className="p-8 space-y-6">
          {mode === 'login' ? (
            /* Login Form */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">College Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="student@college.edu"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
                  />
                </div>
                <p className="text-[10px] text-gray-400 mt-1 font-sans">
                  Tip: Use <code className="bg-gray-100 dark:bg-slate-800 px-1 rounded">student@college.edu</code> & <code className="bg-gray-100 dark:bg-slate-800 px-1 rounded">password</code>, or enter any email to auto-sign-up.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Password</label>
                  <button
                    type="button"
                    onClick={() => showToast('Password reset link sent to your email.', 'info')}
                    className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
                  />
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-xs text-gray-600 dark:text-gray-400 font-medium select-none">
                  Remember Me on this device
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/10 transition flex items-center justify-center gap-2 group cursor-pointer text-sm"
              >
                Sign In to Dashboard
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <div className="text-center pt-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  New to the platform?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Register Now
                  </button>
                </p>
              </div>
            </form>
          ) : (
            /* Registration Form */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Student Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">College Name</label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    required
                    placeholder="National Institute of Technology"
                    value={regCollege}
                    onChange={(e) => setRegCollege(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Department</label>
                  <input
                    type="text"
                    required
                    placeholder="Computer Science"
                    value={regDept}
                    onChange={(e) => setRegDept(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Graduation Year</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <select
                      value={regYear}
                      onChange={(e) => setRegYear(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    required
                    placeholder="student@college.edu"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Confirm Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/10 transition flex items-center justify-center gap-2 group cursor-pointer text-sm"
              >
                Register Account
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <div className="text-center pt-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Login here
                  </button>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
