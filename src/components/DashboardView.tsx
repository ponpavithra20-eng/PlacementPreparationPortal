import React from 'react';
import { Award, Trophy, Calendar, CheckCircle, Clock, BookOpen, Code, FileText, ArrowUpRight, TrendingUp } from 'lucide-react';
import { UserProfile, ProgressState } from '../types';

interface DashboardViewProps {
  user: UserProfile;
  progress: ProgressState;
  onNavigate: (view: string) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function DashboardView({ user, progress, onNavigate, showToast }: DashboardViewProps) {
  
  const totalAptitude = 9;
  const solvedAptitude = progress.completedAptitudeIds.length;
  
  const totalCoding = 5;
  const solvedCoding = progress.solvedCodingProblemIds.length;

  const overallProgress = Math.round(
    (((solvedAptitude / totalAptitude) + (solvedCoding / totalCoding) + (progress.resumeCreated ? 1 : 0) + (progress.interviewsRead.length / 5)) / 4) * 100
  );

  // Dynamic daily goal state check
  const hasAptitudeToday = solvedAptitude > 0;
  const hasCodingToday = solvedCoding > 0;
  const hasResumeToday = progress.resumeCreated;
  const dailyGoalCount = (hasAptitudeToday ? 1 : 0) + (hasCodingToday ? 1 : 0) + (hasResumeToday ? 1 : 0);

  const interviewSchedule = [
    { company: 'Cognizant', date: 'July 15, 2026', time: '10:00 AM', type: 'Technical round' },
    { company: 'Wipro', date: 'July 18, 2026', time: '02:30 PM', type: 'HR & MR round' },
    { company: 'Amazon', date: 'August 02, 2026', time: '11:00 AM', type: 'Bar Raiser' }
  ];

  return (
    <div className="space-y-8 pb-12 text-left" id="dashboard-view">
      
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg shadow-blue-500/10">
        <div className="absolute right-6 bottom-0 opacity-10 pointer-events-none">
          <Trophy className="w-48 h-48" />
        </div>

        <div className="space-y-3 max-w-xl relative z-10">
          <span className="inline-block px-2.5 py-1 bg-white/10 backdrop-blur-md rounded-lg text-[10px] font-bold tracking-wider uppercase font-mono">
            Placement Prep active session
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome Back, {user.name}!
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed font-semibold">
            Your preparation metrics are rising! You are doing better than 84% of candidates from {user.collegeName}. Keep solving algorithms daily.
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Overall Progress */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-gray-400 font-mono">OVERALL COMPLETION</span>
            <span className="p-2 bg-blue-500/10 rounded-xl text-blue-600"><TrendingUp className="w-4 h-4" /></span>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-extrabold text-gray-950 dark:text-white">{overallProgress}%</span>
            <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: `${overallProgress}%` }} />
            </div>
          </div>
        </div>

        {/* Aptitude solved */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-gray-400 font-mono">APTITUDE QUIZZES</span>
            <span className="p-2 bg-indigo-500/10 rounded-xl text-indigo-600"><BookOpen className="w-4 h-4" /></span>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-extrabold text-gray-950 dark:text-white">{solvedAptitude} Solved</span>
            <p className="text-[10px] text-gray-400 font-bold">Of total 9 mock questions</p>
          </div>
        </div>

        {/* Coding progress */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-gray-400 font-mono">CODING PROBLEMS</span>
            <span className="p-2 bg-purple-500/10 rounded-xl text-purple-600"><Code className="w-4 h-4" /></span>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-extrabold text-gray-950 dark:text-white">{solvedCoding} Solved</span>
            <p className="text-[10px] text-gray-400 font-bold">In Python, C, Java, JS</p>
          </div>
        </div>

        {/* Resume status */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-gray-400 font-mono">RESUME STATUS</span>
            <span className="p-2 bg-emerald-500/10 rounded-xl text-emerald-600"><FileText className="w-4 h-4" /></span>
          </div>
          <div className="space-y-1">
            <span className={`text-2xl font-extrabold ${progress.resumeCreated ? 'text-emerald-600' : 'text-amber-500'}`}>
              {progress.resumeCreated ? 'ATS Compiled' : 'Pending'}
            </span>
            <p className="text-[10px] text-gray-400 font-bold">
              {progress.resumeCreated ? 'Ready to download & print' : 'Standard builder empty'}
            </p>
          </div>
        </div>

      </div>

      {/* Secondary split row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Today's Goal Left */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-5">
          <div className="flex justify-between items-center border-b border-gray-50 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-gray-950 dark:text-white text-sm flex items-center gap-1.5">
              Today's Preparatory Goals
            </h3>
            <span className="text-xs font-bold font-mono text-blue-600 bg-blue-50 dark:bg-blue-950/40 px-2 py-1 rounded-md">
              {dailyGoalCount}/3 Completed
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-medium">
            {/* Goal 1 */}
            <div className="flex items-start gap-3 p-3.5 bg-gray-50 dark:bg-slate-950 rounded-2xl border border-gray-50 dark:border-slate-800/40">
              <span className={`mt-0.5 w-4 h-4 rounded-md border shrink-0 flex items-center justify-center ${
                hasAptitudeToday ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300'
              }`}>
                {hasAptitudeToday && '✓'}
              </span>
              <div className="space-y-0.5">
                <h4 className="font-bold text-gray-900 dark:text-white">Review 1 Aptitude category</h4>
                <p className="text-[11px] text-gray-400">Complete at least one Quantitative or Logical question to trigger progress marks.</p>
                {!hasAptitudeToday && (
                  <button onClick={() => onNavigate('aptitude')} className="text-[11px] text-blue-600 dark:text-blue-400 font-bold mt-1.5 hover:underline flex items-center gap-0.5 cursor-pointer">
                    Start practice <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Goal 2 */}
            <div className="flex items-start gap-3 p-3.5 bg-gray-50 dark:bg-slate-950 rounded-2xl border border-gray-50 dark:border-slate-800/40">
              <span className={`mt-0.5 w-4 h-4 rounded-md border shrink-0 flex items-center justify-center ${
                hasCodingToday ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300'
              }`}>
                {hasCodingToday && '✓'}
              </span>
              <div className="space-y-0.5">
                <h4 className="font-bold text-gray-900 dark:text-white">Compile 1 Algorithmic program</h4>
                <p className="text-[11px] text-gray-400">Overcome test cases inside C, C++, Python, or JS inside the sandbox compiler.</p>
                {!hasCodingToday && (
                  <button onClick={() => onNavigate('coding')} className="text-[11px] text-blue-600 dark:text-blue-400 font-bold mt-1.5 hover:underline flex items-center gap-0.5 cursor-pointer">
                    Code now <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Goal 3 */}
            <div className="flex items-start gap-3 p-3.5 bg-gray-50 dark:bg-slate-950 rounded-2xl border border-gray-50 dark:border-slate-800/40">
              <span className={`mt-0.5 w-4 h-4 rounded-md border shrink-0 flex items-center justify-center ${
                hasResumeToday ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300'
              }`}>
                {hasResumeToday && '✓'}
              </span>
              <div className="space-y-0.5">
                <h4 className="font-bold text-gray-900 dark:text-white">Verify ATS placement resume</h4>
                <p className="text-[11px] text-gray-400">Verify details in the standard Resume Builder to complete ATS checklists.</p>
                {!hasResumeToday && (
                  <button onClick={() => onNavigate('resume')} className="text-[11px] text-blue-600 dark:text-blue-400 font-bold mt-1.5 hover:underline flex items-center gap-0.5 cursor-pointer">
                    Build resume <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Interview Schedule Right */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-5">
          <div className="flex justify-between items-center border-b border-gray-50 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-gray-950 dark:text-white text-sm flex items-center gap-1.5">
              Upcoming Recruitment Schedule
            </h3>
            <span className="text-xs font-bold font-mono text-gray-400">July - August 2026</span>
          </div>

          <div className="space-y-3.5">
            {interviewSchedule.map((sched, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-gray-50/80 dark:bg-slate-950 rounded-xl border border-gray-50 dark:border-slate-800/30 text-xs sm:text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold">
                    {sched.company.charAt(0)}
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-gray-900 dark:text-white">{sched.company} Drive</h4>
                    <span className="text-[10px] text-gray-400 font-bold tracking-wide uppercase font-mono">{sched.type}</span>
                  </div>
                </div>

                <div className="text-right space-y-0.5">
                  <span className="font-bold text-gray-800 dark:text-white text-xs block flex items-center gap-1 justify-end">
                    <Calendar className="w-3 h-3 text-blue-500" />
                    {sched.date}
                  </span>
                  <span className="text-[10px] font-bold text-gray-400 block flex items-center gap-1 justify-end">
                    <Clock className="w-3 h-3 text-blue-500" />
                    {sched.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
