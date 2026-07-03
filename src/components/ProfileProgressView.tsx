import React from 'react';
import { Award, Trophy, User, BookOpen, Code, FileText, CheckCircle2, Star, ShieldCheck, Mail, GraduationCap } from 'lucide-react';
import { UserProfile, ProgressState } from '../types';

interface ProfileProgressViewProps {
  user: UserProfile;
  progress: ProgressState;
  onLogout: () => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function ProfileProgressView({ user, progress, onLogout, showToast }: ProfileProgressViewProps) {
  
  // Calculate accurate percentages based on states
  const totalAptitude = 9; // Total mock questions under mockAptitudeCategories
  const solvedAptitudeCount = progress.completedAptitudeIds.length;
  const aptitudePercent = Math.min(Math.round((solvedAptitudeCount / totalAptitude) * 100), 100);

  const totalCoding = 5; // Total mock problems
  const solvedCodingCount = progress.solvedCodingProblemIds.length;
  const codingPercent = Math.min(Math.round((solvedCodingCount / totalCoding) * 100), 100);

  const resumePercent = progress.resumeCreated ? 100 : 0;

  const totalInterviews = 5; // Total mock experiences
  const readInterviewsCount = progress.interviewsRead.length;
  const interviewPercent = Math.min(Math.round((readInterviewsCount / totalInterviews) * 100), 100);

  const overallPercent = Math.round(
    (aptitudePercent + codingPercent + resumePercent + interviewPercent) / 4
  );

  // SVG Circular progress radius specs
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallPercent / 100) * circumference;

  // Mock Leaderboard ranking list
  const leaderboard = [
    { rank: 1, name: 'Amit Patel', score: '3,210 pts', college: 'IIT Delhi' },
    { rank: 2, name: 'Sneha Reddy', score: '2,980 pts', college: 'BITS Pilani' },
    { rank: 3, name: 'Rahul Roy', score: '2,890 pts', college: 'VIT Vellore' },
    { rank: user.leaderboardRank, name: user.name, score: `${overallPercent * 25} pts`, college: user.collegeName, isUser: true },
    { rank: 143, name: 'Divya Iyer', score: '1,200 pts', college: 'PSG Tech' }
  ].sort((a, b) => a.rank - b.rank);

  // Dynamically allocate badges
  const earnedBadges = [...user.badges];
  if (overallPercent >= 25 && !earnedBadges.includes('Active Learner')) earnedBadges.push('Active Learner');
  if (progress.resumeCreated && !earnedBadges.includes('ATS Validated')) earnedBadges.push('ATS Validated');
  if (solvedCodingCount >= 1 && !earnedBadges.includes('Algorithm Artisan')) earnedBadges.push('Algorithm Artisan');
  if (overallPercent === 100 && !earnedBadges.includes('Placement Ready')) earnedBadges.push('Placement Ready');

  const handleClaimCertificate = () => {
    if (overallPercent < 50) {
      showToast('Need at least 50% Overall Progress to unlock Completion Certificate.', 'error');
      return;
    }
    showToast('Completion Certificate generated successfully! Download started.', 'success');
  };

  return (
    <div className="space-y-8 pb-12 text-left" id="profile-progress-view">
      
      {/* Title */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Student Hub & Progress</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Track course accomplishments, certificate eligibilities, earn performance ranks, and view badges.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Col: Profile info & badges */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card */}
          <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm text-center relative overflow-hidden">
            <div className="absolute right-4 top-4 opacity-10">
              <ShieldCheck className="w-24 h-24 text-blue-500" />
            </div>

            <div className="space-y-4 relative z-10">
              {/* Avatar placeholder */}
              <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-extrabold text-3xl mx-auto border-4 border-white dark:border-slate-900 shadow-md">
                {user.name.charAt(0)}
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-gray-950 dark:text-white">{user.name}</h3>
                <p className="text-[11px] text-gray-400 font-bold font-mono uppercase tracking-widest">{user.department}</p>
              </div>

              <div className="space-y-2 pt-2 text-xs text-gray-500 dark:text-gray-400 text-left border-t border-gray-50 dark:border-slate-800/60">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className="truncate">{user.collegeName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{user.year} of Study</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className="truncate">{user.email}</span>
                </div>
              </div>

              <button
                onClick={onLogout}
                className="w-full py-2 bg-red-50 text-red-600 hover:bg-red-100/50 dark:bg-red-950/20 dark:text-red-400 font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Log Out Account
              </button>
            </div>
          </div>

          {/* Badges card */}
          <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 p-5 rounded-3xl shadow-sm space-y-4 text-left">
            <h3 className="font-bold text-gray-950 dark:text-white text-sm flex items-center gap-1.5">
              <Award className="text-blue-600" />
              Achievements & Badges
            </h3>

            <div className="grid grid-cols-2 gap-3 pt-1">
              {earnedBadges.map((badge, idx) => {
                // Dynamically select badge icons or colors
                let color = 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300';
                if (badge === 'ATS Validated') color = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';
                if (badge === 'Algorithm Artisan') color = 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300';
                if (badge === 'Placement Ready') color = 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300';

                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-2xl text-center flex flex-col items-center justify-center space-y-1.5 border border-transparent hover:border-gray-100 dark:hover:border-slate-800/40 transition shadow-inner ${color}`}
                  >
                    <Award className="w-6 h-6" />
                    <span className="text-[10px] font-bold tracking-tight block leading-snug">{badge}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Col: Overall progress circular bar & leaderboards */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Progress Circular & Breakdowns */}
          <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* SVG Circular bar left */}
            <div className="md:col-span-5 flex flex-col items-center justify-center space-y-4 border-b md:border-b-0 md:border-r border-gray-100 dark:border-slate-800 pb-6 md:pb-0 md:pr-6">
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* SVG circular track */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    className="stroke-gray-100 dark:stroke-slate-800"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    className="stroke-blue-600 transition-all duration-1000 ease-out"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                </svg>
                {/* Center text */}
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-extrabold text-gray-950 dark:text-white">{overallPercent}%</span>
                  <span className="text-[9px] font-bold text-gray-400 font-mono tracking-wider">OVERALL PREP</span>
                </div>
              </div>

              <div className="text-center space-y-1">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Current status</p>
                <h4 className="font-extrabold text-gray-900 dark:text-white text-sm">
                  {overallPercent >= 75 ? '🔥 Placements-ready Tier' : overallPercent >= 25 ? '⚡ Dynamic Mid-Prep' : '🌱 Gateway Beginner'}
                </h4>
              </div>
            </div>

            {/* Breakdowns right */}
            <div className="md:col-span-7 space-y-4">
              <h3 className="font-bold text-gray-400 font-mono text-[10px] tracking-wider uppercase">Sectional Breakdowns</h3>
              
              {/* Aptitude progress */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                    Aptitude Quizzes
                  </span>
                  <span>{aptitudePercent}%</span>
                </div>
                <div className="h-2 w-full bg-gray-50 dark:bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${aptitudePercent}%` }} />
                </div>
              </div>

              {/* Coding progress */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                    <Code className="w-3.5 h-3.5 text-blue-500" />
                    Algorithmic Coding
                  </span>
                  <span>{codingPercent}%</span>
                </div>
                <div className="h-2 w-full bg-gray-50 dark:bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${codingPercent}%` }} />
                </div>
              </div>

              {/* Resume progress */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-blue-500" />
                    ATS Resume Creation
                  </span>
                  <span>{resumePercent}%</span>
                </div>
                <div className="h-2 w-full bg-gray-50 dark:bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${resumePercent}%` }} />
                </div>
              </div>

              {/* Interview progress */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-blue-500" />
                    Interview Experiences Reviewed
                  </span>
                  <span>{interviewPercent}%</span>
                </div>
                <div className="h-2 w-full bg-gray-50 dark:bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${interviewPercent}%` }} />
                </div>
              </div>

              {/* Certificate Download CTA */}
              <div className="pt-2">
                <button
                  onClick={handleClaimCertificate}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all shadow-sm cursor-pointer ${
                    overallPercent >= 50
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:opacity-90'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Download Training Certificate {overallPercent < 50 && '(Unlocks at 50%)'}
                </button>
              </div>
            </div>

          </div>

          {/* Leaderboard Table list */}
          <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm text-left space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-1.5">
              <Trophy className="text-amber-500" />
              National Student Leaderboard Rank
            </h3>

            <div className="overflow-hidden border border-slate-100 dark:border-slate-800 rounded-2xl">
              <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800/60">
                <thead className="bg-slate-50 dark:bg-slate-950 text-left font-mono text-[9px] font-bold text-slate-400 tracking-wider">
                  <tr>
                    <th scope="col" className="px-4 py-3">RANK</th>
                    <th scope="col" className="px-4 py-3">CANDIDATE NAME</th>
                    <th scope="col" className="px-4 py-3">COLLEGE / SCHOOL</th>
                    <th scope="col" className="px-4 py-3 text-right">POINTS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  {leaderboard.map((student, idx) => {
                    const isRankUser = student.isUser;

                    return (
                      <tr 
                        key={idx} 
                        className={isRankUser ? 'bg-blue-500/10 text-blue-900 dark:text-blue-300 font-semibold' : ''}
                      >
                        <td className="px-4 py-3 font-bold">
                          #{student.rank}
                        </td>
                        <td className="px-4 py-3 font-bold text-gray-900 dark:text-white">
                          {student.name} {isRankUser && '(You)'}
                        </td>
                        <td className="px-4 py-3 truncate max-w-[180px]">
                          {student.college}
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-gray-950 dark:text-white">
                          {student.score}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
