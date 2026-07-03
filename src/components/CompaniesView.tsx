import React, { useState } from 'react';
import { Award, Search, SlidersHorizontal, BookOpen, User, HelpCircle, ChevronRight, CheckCircle, ArrowRight } from 'lucide-react';
import { mockCompanyPreps } from '../mockData';
import { CompanyPrep } from '../types';

interface CompaniesViewProps {
  initialSearchQuery?: string;
  onNavigateToAptitude: () => void;
  onNavigateToCoding: () => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function CompaniesView({ 
  initialSearchQuery = '', 
  onNavigateToAptitude, 
  onNavigateToCoding, 
  showToast 
}: CompaniesViewProps) {
  const [search, setSearch] = useState(initialSearchQuery);
  const [filterType, setFilterType] = useState<'all' | 'product' | 'service'>('all');
  const [expandedCompanyId, setExpandedCompanyId] = useState<string | null>(null);

  // Group companies loosely for filters
  const getCompanyType = (id: string): 'product' | 'service' => {
    if (['google', 'amazon', 'microsoft', 'zoho'].includes(id)) {
      return 'product';
    }
    return 'service';
  };

  const filteredCompanies = mockCompanyPreps.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterType === 'all' || getCompanyType(c.id) === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleStartPrep = (companyName: string, id: string) => {
    showToast(`Enrolled in specialized ${companyName} Preparatory Track!`, 'success');
    
    // Smooth scroll to related practice modules or direct them
    if (['google', 'amazon', 'microsoft', 'zoho'].includes(id)) {
      onNavigateToCoding();
    } else {
      onNavigateToAptitude();
    }
  };

  return (
    <div className="space-y-8 pb-12 text-left" id="companies-view">
      {/* Title */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Company-wise Preparation</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Crack recruitment patterns by practicing questions specifically curated for top international brands.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400 mt-0.5" />
          <input
            type="text"
            placeholder="Search Amazon, TCS, Google..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs transition"
          />
        </div>

        {/* Filter triggers */}
        <div className="flex bg-gray-100 dark:bg-slate-800 p-1.5 rounded-xl border border-gray-200/50 dark:border-slate-800 w-full md:w-auto overflow-x-auto shrink-0">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              filterType === 'all'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            All Companies
          </button>
          <button
            onClick={() => setFilterType('product')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              filterType === 'product'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Product Based
          </button>
          <button
            onClick={() => setFilterType('service')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              filterType === 'service'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Service Based
          </button>
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredCompanies.map((company) => {
          const isExpanded = expandedCompanyId === company.id;
          const isProduct = getCompanyType(company.id) === 'product';

          return (
            <div
              key={company.id}
              className={`bg-white dark:bg-slate-900 border ${
                isExpanded 
                  ? 'border-blue-500/30 ring-2 ring-blue-500/5' 
                  : 'border-gray-100 dark:border-slate-800 hover:border-gray-200 dark:hover:border-slate-800'
              } rounded-3xl p-6 shadow-sm transition-all flex flex-col justify-between`}
            >
              <div className="space-y-4">
                {/* Header card info */}
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-4 text-left">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg text-white shadow-md ${
                      company.id === 'google' ? 'bg-gradient-to-br from-red-500 via-blue-500 to-yellow-500' :
                      company.id === 'amazon' ? 'bg-gradient-to-br from-orange-500 to-slate-800' :
                      company.id === 'microsoft' ? 'bg-gradient-to-br from-blue-500 to-indigo-600' :
                      company.id === 'tcs' ? 'bg-gradient-to-br from-blue-700 to-indigo-900' :
                      company.id === 'zoho' ? 'bg-gradient-to-br from-red-600 to-amber-500' :
                      'bg-gradient-to-br from-blue-600 to-indigo-700'
                    }`}>
                      {company.logo}
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-gray-950 dark:text-white">{company.name}</h3>
                      <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-md text-[9px] font-bold ${
                        isProduct 
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' 
                          : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300'
                      }`}>
                        {isProduct ? 'Product-Based Tier' : 'Service-Based Tier'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setExpandedCompanyId(isExpanded ? null : company.id)}
                    className="px-3 py-1.5 border border-gray-100 dark:border-slate-800 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-950 text-[10px] font-bold text-blue-600 dark:text-blue-400 cursor-pointer transition"
                  >
                    {isExpanded ? 'Hide Info' : 'Show Roadmap'}
                  </button>
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                  {company.description}
                </p>

                {/* Roadmaps and technical processes (only if expanded) */}
                {isExpanded && (
                  <div className="pt-4 border-t border-gray-100 dark:border-slate-800/60 space-y-5 animate-fade-in text-xs text-gray-600 dark:text-gray-300">
                    
                    {/* Selection process details */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-gray-400 font-mono text-[10px] tracking-wider">RECRUITMENT PIPELINE</h4>
                      <div className="flex flex-wrap items-center gap-2">
                        {company.selectionProcess.map((step, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-1 bg-gray-50 dark:bg-slate-950 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold border border-gray-100 dark:border-slate-800/40">
                            <span className="w-4 h-4 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold text-[9px]">
                              {sIdx + 1}
                            </span>
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Round breakdown details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-3 bg-gray-50 dark:bg-slate-950 rounded-xl space-y-1">
                        <span className="font-bold text-blue-600 dark:text-blue-400 text-[10px]">Aptitude Round</span>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-snug">{company.aptitudeRound}</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-slate-950 rounded-xl space-y-1">
                        <span className="font-bold text-indigo-600 dark:text-indigo-400 text-[10px]">Technical Round</span>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-snug">{company.technicalRound}</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-slate-950 rounded-xl space-y-1">
                        <span className="font-bold text-amber-600 dark:text-amber-400 text-[10px]">HR Interview</span>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-snug">{company.hrRound}</p>
                      </div>
                    </div>

                    {/* Important topics checklist */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-gray-400 font-mono text-[10px] tracking-wider">CRITICAL REQUISITE TOPICS</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {company.importantTopics.map((topic, tIdx) => (
                          <span key={tIdx} className="px-2 py-1 bg-blue-50/40 dark:bg-blue-950/20 text-blue-600 dark:text-blue-300 text-[10px] font-bold rounded-md">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* FAQs Accordion */}
                    {company.faq && company.faq.length > 0 && (
                      <div className="space-y-2.5">
                        <h4 className="font-bold text-gray-400 font-mono text-[10px] tracking-wider">FREQUENTLY ASKED QUESTIONS</h4>
                        {company.faq.map((faq, fIdx) => (
                          <div key={fIdx} className="p-3 bg-gray-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800/30">
                            <p className="font-bold text-gray-800 dark:text-white flex items-center gap-1.5">
                              <HelpCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                              {faq.question}
                            </p>
                            <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{faq.answer}</p>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                )}
              </div>

              {/* Prepare Now Button */}
              <div className="pt-6 border-t border-gray-50 dark:border-slate-800/60 mt-6 flex justify-end">
                <button
                  onClick={() => handleStartPrep(company.name, company.id)}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  Prepare Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
