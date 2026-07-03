import React, { useState, useEffect } from 'react';
import { BookOpen, Code, Award, FileText, ArrowRight, Star, Quote, Mail, Phone, MapPin, Send, Search, Sparkles, Trophy } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  isLoggedIn: boolean;
  onSearchCompany: (searchQuery: string) => void;
}

export default function HomeView({ onNavigate, isLoggedIn, onSearchCompany }: HomeViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Animated counters
  const [stats, setStats] = useState({ students: 0, companies: 0, package: 0, placementRate: 0 });

  useEffect(() => {
    const duration = 1500;
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        students: Math.min(Math.floor((15000 / steps) * step), 15000),
        companies: Math.min(Math.floor((150 / steps) * step), 150),
        package: Math.min(Math.floor((45 / steps) * step), 45),
        placementRate: Math.min(Math.floor((94 / steps) * step), 94),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const testimonials = [
    {
      name: 'Aditya Sen',
      role: 'SDE at Amazon',
      college: 'IIT Kharagpur',
      text: 'The coding practice and real-world company experiences on this portal helped me crack Amazon\'s Bar Raiser round. The integrated workspace resume builder was also a game changer!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Anjali Sharma',
      role: 'Systems Engineer at TCS',
      college: 'VIT Chennai',
      text: 'I passed the TCS Digital NQT with flying colors. The Aptitude rounds on this site correspond perfectly to actual exam questions. High quality and super clean layout!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Kabir Verma',
      role: 'Frontend Dev at Zoho',
      college: 'PSG Tech, Coimbatore',
      text: 'The UI is extremely intuitive. Solving C/C++ logical outputs and simulating coding challenges within the browser gave me the boost I needed for the offline technical interviews.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
    }
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearchCompany(searchTerm);
      onNavigate('companies');
    }
  };

  return (
    <div className="space-y-20 pb-12" id="home-view">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/40 via-transparent to-indigo-50/20 dark:from-slate-900/40 dark:to-slate-950/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 rounded-full text-xs font-semibold tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                YOUR ULTIMATE CAREER LAUNCHPAD
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                Crack Your Dream Job with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                  Precision Prep
                </span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
                The comprehensive platform curated to help you master Aptitude, Code compilers, Company-specific selection patterns, and build industry-grade standard Resumes.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="relative flex-grow">
                  <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search prep materials for Google, TCS, Amazon..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition shadow-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center gap-2 shrink-0"
                >
                  Search Guide
                </button>
              </form>

              {/* Call-to-Actions */}
              <div className="flex flex-wrap gap-4 items-center">
                <button
                  onClick={() => onNavigate(isLoggedIn ? 'dashboard' : 'login')}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-indigo-500/30 transition flex items-center gap-2 group cursor-pointer"
                >
                  Start Preparing
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('features-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-4 bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-slate-700 font-medium rounded-xl transition cursor-pointer"
                >
                  Explore Modules
                </button>
              </div>
            </div>

            {/* Hero Visuals */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 opacity-20 blur-lg" />
                <div className="relative bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full bg-red-400" />
                      <span className="w-3 h-3 rounded-full bg-yellow-400" />
                      <span className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <span className="text-xs font-mono text-gray-400">placement_tracker.js</span>
                  </div>

                  <div className="space-y-4 font-mono text-sm">
                    <div className="flex justify-between items-center bg-gray-50 dark:bg-slate-950 p-3 rounded-lg border border-gray-100 dark:border-slate-800">
                      <span className="text-blue-600 dark:text-blue-400">🎯 Coding Success Rate</span>
                      <span className="font-bold text-gray-800 dark:text-white">88.5%</span>
                    </div>
                    <div className="flex justify-between items-center bg-gray-50 dark:bg-slate-950 p-3 rounded-lg border border-gray-100 dark:border-slate-800">
                      <span className="text-indigo-600 dark:text-indigo-400">📊 Quizzes Cleared</span>
                      <span className="font-bold text-gray-800 dark:text-white">32,451</span>
                    </div>
                    <div className="flex justify-between items-center bg-gray-50 dark:bg-slate-950 p-3 rounded-lg border border-gray-100 dark:border-slate-800">
                      <span className="text-emerald-600 dark:text-emerald-400">🏆 Active Job Offers</span>
                      <span className="font-bold text-gray-800 dark:text-white">1,409+</span>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl space-y-2">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                      <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">LEADERBOARD TOP ACHIEVER</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Rahul Roy completed 12 Medium Coding problems today!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 dark:bg-slate-900/50 py-12 rounded-3xl border border-gray-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <p className="text-4xl md:text-5xl font-extrabold text-blue-600 dark:text-blue-400">{stats.students.toLocaleString()}+</p>
              <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Students Prepared</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl md:text-5xl font-extrabold text-indigo-600 dark:text-indigo-400">{stats.companies}+</p>
              <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Hiring Companies</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl md:text-5xl font-extrabold text-emerald-600 dark:text-emerald-400">{stats.package} LPA</p>
              <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Highest Package</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl md:text-5xl font-extrabold text-orange-600 dark:text-orange-400">{stats.placementRate}%</p>
              <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Placement Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features-section" className="space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Everything You Need to Get Hired
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            A singular, highly optimized prep workflow matching the patterns of leading tech, product, and service-based companies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Aptitude */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/20 dark:hover:border-blue-500/30 transition text-left group">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Aptitude Mastery</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
              Step-by-step quantitative, logical reasoning, verbal competency, and data analysis quizzes designed by experts.
            </p>
            <button
              onClick={() => onNavigate('aptitude')}
              className="text-blue-600 dark:text-blue-400 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
            >
              Start Practice <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Code practice */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/20 dark:hover:border-blue-500/30 transition text-left group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
              <Code className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Interactive Coding</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
              Solve algorithmic challenges in Python, JavaScript, Java, C++, and C. Real-time compilation and test-case checker.
            </p>
            <button
              onClick={() => onNavigate('coding')}
              className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
            >
              Code Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Company-wise preparation */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/20 dark:hover:border-blue-500/30 transition text-left group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-6 group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Company Pathways</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
              Unlock recruitment structures, previous questions, selection processes, and FAQs for Google, Amazon, TCS, Microsoft.
            </p>
            <button
              onClick={() => onNavigate('companies')}
              className="text-amber-600 dark:text-amber-400 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
            >
              Browse Companies <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Resume builder */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/20 dark:hover:border-blue-500/30 transition text-left group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Resume Builder</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
              Standard structured ATS-friendly resume builder. Print or download custom formatted resumes directly from the portal.
            </p>
            <button
              onClick={() => onNavigate('resume')}
              className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
            >
              Build Resume <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interview Experiences */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/20 dark:hover:border-blue-500/30 transition text-left group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Interview Diaries</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
              Read real-life recruitment experiences, panel questioning formats, tips, and selection secrets from successful seniors.
            </p>
            <button
              onClick={() => onNavigate('interviews')}
              className="text-purple-600 dark:text-purple-400 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
            >
              View Experiences <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Smart Tracking */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/20 dark:hover:border-blue-500/30 transition text-left group">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-600 dark:text-pink-400 mb-6 group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Progress Tracking</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
              Visualize completion analytics, circular tracking vectors, earn specific achievement badges, and climb leaderboard ranks.
            </p>
            <button
              onClick={() => onNavigate('progress')}
              className="text-pink-600 dark:text-pink-400 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
            >
              Check Progress <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gradient-to-br from-gray-950 to-slate-900 text-white py-16 px-6 sm:px-12 rounded-3xl relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500/5 hover:bg-blue-500/10 pointer-events-none transition-colors" />
        <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
          <Quote className="w-12 h-12 text-blue-400 mx-auto opacity-60" />
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Success Stories from Fellow Students
          </h2>

          <div className="min-h-[160px] flex items-center justify-center">
            <p className="text-lg md:text-xl text-gray-300 italic leading-relaxed">
              "{testimonials[activeTestimonial].text}"
            </p>
          </div>

          <div className="flex flex-col items-center space-y-3">
            <img
              src={testimonials[activeTestimonial].avatar}
              alt={testimonials[activeTestimonial].name}
              className="w-16 h-16 rounded-full border-2 border-blue-400 object-cover shadow-lg"
              referrerPolicy="no-referrer"
            />
            <div>
              <h4 className="font-bold text-white text-base">{testimonials[activeTestimonial].name}</h4>
              <p className="text-xs text-blue-400 font-medium">
                {testimonials[activeTestimonial].role} ({testimonials[activeTestimonial].college})
              </p>
            </div>
          </div>

          {/* Rating indicator */}
          <div className="flex justify-center gap-1">
            {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>

          {/* Testimonial Nav Dots */}
          <div className="flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeTestimonial ? 'bg-blue-500 w-6' : 'bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About & Contact Page Sections combined inside Home */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8" id="about-contact">
        {/* About Section */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-8 space-y-6 text-left">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">About the Portal</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            The **Placement Preparation Portal** is a student-centric platform dedicated to lowering the entry barrier for placements. We streamline technical, aptitude, and interview methodologies under one cohesive workspace.
          </p>
          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xs font-bold shrink-0">1</span>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Industry Standard Curriculums</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Content modeled directly on assessments like TCS NQT, AMCAT, and top company criteria.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xs font-bold shrink-0">2</span>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Hands-on Sandbox Compilers</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">No configuration required. Run mock test-suites natively directly inside browser views.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-8 space-y-6 text-left">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Contact & Support</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Have queries, bugs, or need custom training for your institution? Send a brief message, and our admin team will reply promptly.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully! Our support agents will reach out within 24 hours.'); }} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Full Name"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs"
              />
            </div>
            <textarea
              required
              rows={3}
              placeholder="How can we assist you with your placement preparation?"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              Send Message
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-gray-100 dark:border-slate-800 text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-blue-500" />
              <span>placement-prep@edu.org</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-blue-500" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-500" />
              <span>IT Park, Chennai, India</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
