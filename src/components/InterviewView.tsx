import React, { useState } from 'react';
import { Award, Search, Sparkles, User, Calendar, BookOpen, ChevronRight, XCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { mockInterviewExperiences } from '../mockData';
import { InterviewExperience } from '../types';

interface InterviewViewProps {
  readIds: string[];
  onMarkRead: (id: string) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function InterviewView({ readIds, onMarkRead, showToast }: InterviewViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExp, setSelectedExp] = useState<InterviewExperience | null>(null);

  const filteredExps = mockInterviewExperiences.filter((exp) => {
    return exp.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
           exp.role.toLowerCase().includes(searchTerm.toLowerCase()) || 
           exp.studentName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleOpenExperience = (exp: InterviewExperience) => {
    setSelectedExp(exp);
    onMarkRead(exp.id);
  };

  const handleClose = () => {
    setSelectedExp(null);
  };

  return (
    <div className="space-y-8 pb-12 text-left" id="interview-experience-view">
      {!selectedExp ? (
        /* Card grid list view */
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Student Interview Diaries</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Read real-life assessment questions and panel interviews compiled by seniors who successfully placed.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400 mt-0.5" />
            <input
              type="text"
              placeholder="Search TCS, SDE, software developer diaries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs transition"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExps.map((exp) => {
              const isRead = readIds.includes(exp.id);
              const isSelected = exp.verdict === 'Selected';

              return (
                <div
                  key={exp.id}
                  className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase font-mono tracking-widest">
                        {exp.company}
                      </span>
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded-md flex items-center gap-1 ${
                        isSelected 
                          ? 'bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-300' 
                          : 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                      }`}>
                        {isSelected ? 'Placed' : 'Not Selected'}
                      </span>
                    </div>

                    <div className="space-y-1 text-left">
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1">{exp.role}</h4>
                      <p className="text-[11px] text-gray-400 font-bold">{exp.studentName} ({exp.batch})</p>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">
                      {exp.experience}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-50 dark:border-slate-800/60 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-400">
                      {isRead ? '✅ Already Read' : '📖 Unread'}
                    </span>
                    <button
                      onClick={() => handleOpenExperience(exp)}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      Read Diary
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Detailed modal view */
        <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <button
              onClick={handleClose}
              className="px-4 py-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-lg transition flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Experiences
            </button>
            <span className="text-xs font-mono font-bold text-gray-400">
              Diary ID: {selectedExp.id}
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-lg">
            
            {/* Header info */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-50 dark:border-slate-800">
              <div className="space-y-1">
                <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest font-mono">
                  {selectedExp.company} Interview Experience
                </span>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white pt-1">{selectedExp.role}</h2>
                <div className="flex items-center gap-2 text-xs text-gray-400 font-bold">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {selectedExp.studentName}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedExp.batch}
                  </span>
                </div>
              </div>

              <div className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                selectedExp.verdict === 'Selected'
                  ? 'bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-300'
                  : 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
              }`}>
                Verdict: {selectedExp.verdict}
              </div>
            </div>

            {/* General Experience description */}
            <div className="space-y-2">
              <h4 className="font-bold text-gray-400 font-mono text-[10px] tracking-wider uppercase">OVERVIEW</h4>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-semibold">
                {selectedExp.experience}
              </p>
            </div>

            {/* Rounds details timeline */}
            <div className="space-y-4">
              <h4 className="font-bold text-gray-400 font-mono text-[10px] tracking-wider uppercase">SELECTION ROUND DETAILS</h4>
              <div className="space-y-4 border-l-2 border-blue-500/10 pl-4 ml-2">
                {selectedExp.rounds.map((round, rIdx) => (
                  <div key={rIdx} className="space-y-1 relative">
                    <span className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-white dark:ring-slate-900" />
                    <h5 className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                      {round.name}
                    </h5>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      {round.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Valuable tips box */}
            {selectedExp.tips && selectedExp.tips.length > 0 && (
              <div className="p-5 bg-blue-500/5 rounded-2xl border border-blue-500/10 space-y-3">
                <h5 className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1.5 uppercase tracking-wider font-mono text-xs">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  Seniors' Recommendations
                </h5>
                <ul className="list-disc list-inside text-xs text-gray-600 dark:text-gray-300 space-y-1.5 pl-1 leading-relaxed">
                  {selectedExp.tips.map((tip, tIdx) => (
                    <li key={tIdx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
