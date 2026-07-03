import React, { useState } from 'react';
import { BookOpen, Award, ArrowLeft, ArrowRight, CheckCircle2, XCircle, Info, RefreshCw, PlayCircle } from 'lucide-react';
import { mockAptitudeCategories } from '../mockData';
import { AptitudeQuestion, AptitudeCategory } from '../types';

interface AptitudeViewProps {
  completedIds: string[];
  onCompleteQuestion: (questionId: string) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function AptitudeView({ completedIds, onCompleteQuestion, showToast }: AptitudeViewProps) {
  const [activeCategory, setActiveCategory] = useState<AptitudeCategory | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const startQuiz = (category: AptitudeCategory) => {
    if (!category.questions || category.questions.length === 0) {
      showToast('No questions available in this category yet.', 'info');
      return;
    }
    setActiveCategory(category);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  const handleNext = () => {
    if (!activeCategory) return;
    
    // Check if we are at the end of the quiz
    if (currentQuestionIndex + 1 < activeCategory.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
      showToast(`Quiz completed! You scored ${score}/${activeCategory.questions.length}`, 'success');
    }
  };

  const handleOptionSelect = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (!activeCategory || selectedOption === null || isSubmitted) return;
    
    const question = activeCategory.questions[currentQuestionIndex];
    const isCorrect = selectedOption === question.correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      onCompleteQuestion(question.id);
    }
    
    setIsSubmitted(true);
  };

  const exitQuiz = () => {
    setActiveCategory(null);
  };

  return (
    <div className="space-y-8 pb-12" id="aptitude-view">
      {!activeCategory ? (
        /* Categories Hub */
        <div className="space-y-8 text-left animate-fade-in">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Aptitude Preparation</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Aptitude tests are the critical gateway round for over 90% of recruitment cycles. Master these sections to proceed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockAptitudeCategories.map((category) => {
              // Count completed questions in this category
              const totalQuestions = category.questions.length;
              const categoryCompletedCount = category.questions.filter(q => completedIds.includes(q.id)).length;
              const progressPercentage = totalQuestions > 0 ? Math.round((categoryCompletedCount / totalQuestions) * 100) : 0;

              return (
                <div
                  key={category.id}
                  className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        category.difficulty === 'Easy' 
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' 
                          : category.difficulty === 'Medium' 
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' 
                          : 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                      }`}>
                        {category.difficulty} Difficulty
                      </span>
                      <span className="text-xs font-mono text-gray-400 font-bold">
                        {category.questionCount} Total Questions
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">{category.title}</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{category.description}</p>
                    </div>

                    {/* Progress slider bar */}
                    <div className="space-y-1 pt-2">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-gray-400">Completed: {categoryCompletedCount}/{totalQuestions}</span>
                        <span className="text-blue-600 dark:text-blue-400">{progressPercentage}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-500" 
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-50 dark:border-slate-800/60 mt-6 flex justify-end">
                    <button
                      onClick={() => startQuiz(category)}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4" />
                      Practice MCQ Questions
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Guidelines Box */}
          <div className="bg-gray-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-gray-100 dark:border-slate-800 flex gap-4 items-start">
            <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-600 shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-gray-900 dark:text-white text-sm">Adaptive Quiz Rules</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Quizzes can be retaken as many times as needed. Answering correct options adds points to your overall dashboard progress counter immediately. Try to read the mathematical explanations at the end of each question to learn quick arithmetic shortcuts!
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Quiz Active Session Console */
        <div className="max-w-3xl mx-auto text-left animate-fade-in space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={exitQuiz}
              className="px-4 py-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-lg transition flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Exit Quiz
            </button>
            <span className="text-xs font-mono font-bold text-gray-400">
              Category: {activeCategory.title}
            </span>
          </div>

          {!quizFinished ? (
            /* Active Question Screen */
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl shadow-lg p-6 sm:p-8 space-y-6">
              {/* Progress counter header */}
              <div className="flex justify-between items-center text-xs text-gray-400 font-bold font-mono">
                <span>QUESTION {currentQuestionIndex + 1} OF {activeCategory.questions.length}</span>
                <span className="text-emerald-500">SCORE: {score}</span>
              </div>

              {/* Progress line */}
              <div className="h-1 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / activeCategory.questions.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <p className="text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-relaxed">
                {activeCategory.questions[currentQuestionIndex].question}
              </p>

              {/* Option Radio/Buttons */}
              <div className="space-y-3 pt-2">
                {activeCategory.questions[currentQuestionIndex].options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectAnswer = idx === activeCategory.questions[currentQuestionIndex].correctAnswer;
                  
                  // Color styling based on submission state
                  let optionStyle = 'border-gray-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 bg-white dark:bg-slate-900';
                  
                  if (isSubmitted) {
                    if (isCorrectAnswer) {
                      optionStyle = 'border-green-500 bg-green-50/50 dark:bg-green-950/20 text-green-900 dark:text-green-300';
                    } else if (isSelected) {
                      optionStyle = 'border-red-500 bg-red-50/50 dark:bg-red-950/20 text-red-900 dark:text-red-300';
                    } else {
                      optionStyle = 'border-gray-100 dark:border-slate-800/50 opacity-60 bg-white dark:bg-slate-900';
                    }
                  } else if (isSelected) {
                    optionStyle = 'border-blue-500 ring-2 ring-blue-500/10 bg-blue-50/20 dark:bg-blue-950/10';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => handleOptionSelect(idx)}
                      className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm font-semibold flex items-center justify-between transition-all ${optionStyle} ${!isSubmitted ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <span className="flex gap-3 items-center">
                        <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center border shrink-0 ${
                          isSelected ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50 dark:bg-slate-950 border-gray-200 dark:border-slate-800 text-gray-500'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {option}
                      </span>

                      {isSubmitted && isCorrectAnswer && <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />}
                      {isSubmitted && isSelected && !isCorrectAnswer && <XCircle className="w-5 h-5 text-red-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end pt-4 border-t border-gray-50 dark:border-slate-800/60">
                {!isSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold rounded-lg text-xs transition shadow-sm cursor-pointer"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs transition shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    {currentQuestionIndex + 1 < activeCategory.questions.length ? 'Next Question' : 'Finish Quiz'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Mathematical / Logical Explanation Block */}
              {isSubmitted && (
                <div className="p-5 bg-blue-500/5 rounded-2xl border border-blue-500/10 space-y-2 animate-fade-in text-xs leading-relaxed">
                  <h5 className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1.5 uppercase tracking-wider font-mono">
                    <Info className="w-4 h-4" />
                    Step-by-Step Explanation
                  </h5>
                  <p className="text-gray-700 dark:text-gray-300">
                    {activeCategory.questions[currentQuestionIndex].explanation}
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* Quiz Completed Summary Screen */
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-8 shadow-xl text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto text-3xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">Category Cleared!</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  You successfully reviewed and practiced the questions under {activeCategory.title}.
                </p>
              </div>

              <div className="p-6 bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-2xl max-w-xs mx-auto space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block font-mono">Final Quiz Grade</span>
                <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                  {score} / {activeCategory.questions.length}
                </span>
                <p className="text-[11px] text-gray-500 mt-1 font-semibold">
                  ({Math.round((score / activeCategory.questions.length) * 100)}% Accuracy rate)
                </p>
              </div>

              <div className="flex gap-4 justify-center pt-4">
                <button
                  onClick={() => startQuiz(activeCategory)}
                  className="px-5 py-2.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-lg transition flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </button>
                <button
                  onClick={exitQuiz}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition cursor-pointer"
                >
                  Back to Categories
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
