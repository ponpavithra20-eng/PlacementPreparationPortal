import React, { useState } from 'react';
import { FileText, Plus, Trash, Download, Printer, CheckCircle, Award, Sparkles } from 'lucide-react';
import { ResumeData } from '../types';

interface ResumeViewProps {
  resumeCreated: boolean;
  onSetResumeCreated: () => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function ResumeView({ resumeCreated, onSetResumeCreated, showToast }: ResumeViewProps) {
  // Resume initial template state
  const [resume, setResume] = useState<ResumeData>({
    fullName: 'John Doe',
    email: 'johndoe@college.edu',
    phone: '+91 98765 43210',
    github: 'github.com/johndoe',
    linkedin: 'linkedin.com/in/johndoe',
    education: [
      { school: 'National Institute of Technology', degree: 'B.Tech in Computer Science', year: '2022 - 2026', gpa: '8.9 CGPA' }
    ],
    skills: ['C++', 'Python', 'React.js', 'SQL', 'Data Structures', 'Git'],
    projects: [
      { title: 'Placement Portal', desc: 'Developed a responsive preparatory application integrating code compilers and aptitude testing loops.', tech: 'React, Tailwind CSS, TypeScript' }
    ],
    certifications: ['AWS Cloud Practitioner', 'Google IT Support Specialization'],
    achievements: ['Won 1st Place in Inter-college Hackathon', 'Solved 300+ problems on LeetCode'],
    experience: [
      { company: 'Techture Labs', role: 'Software Engineer Intern', duration: 'May 2025 - July 2025', desc: 'Assisted in building REST APIs using Python and optimizing Postgres queries.' }
    ]
  });

  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [newSkill, setNewSkill] = useState('');
  const [newCert, setNewCert] = useState('');
  const [newAch, setNewAch] = useState('');

  // Handle nested education edits
  const updateEducation = (index: number, field: string, val: string) => {
    const updated = [...resume.education];
    updated[index] = { ...updated[index], [field]: val };
    setResume({ ...resume, education: updated });
  };

  const addEducation = () => {
    setResume({
      ...resume,
      education: [...resume.education, { school: '', degree: '', year: '', gpa: '' }]
    });
  };

  const deleteEducation = (idx: number) => {
    setResume({
      ...resume,
      education: resume.education.filter((_, i) => i !== idx)
    });
  };

  // Handle experience list edits
  const updateExperience = (index: number, field: string, val: string) => {
    const updated = [...resume.experience];
    updated[index] = { ...updated[index], [field]: val };
    setResume({ ...resume, experience: updated });
  };

  const addExperience = () => {
    setResume({
      ...resume,
      experience: [...resume.experience, { company: '', role: '', duration: '', desc: '' }]
    });
  };

  const deleteExperience = (idx: number) => {
    setResume({
      ...resume,
      experience: resume.experience.filter((_, i) => i !== idx)
    });
  };

  // Handle projects list edits
  const updateProject = (index: number, field: string, val: string) => {
    const updated = [...resume.projects];
    updated[index] = { ...updated[index], [field]: val };
    setResume({ ...resume, projects: updated });
  };

  const addProject = () => {
    setResume({
      ...resume,
      projects: [...resume.projects, { title: '', desc: '', tech: '' }]
    });
  };

  const deleteProject = (idx: number) => {
    setResume({
      ...resume,
      projects: resume.projects.filter((_, i) => i !== idx)
    });
  };

  // Skill array management
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    setResume({ ...resume, skills: [...resume.skills, newSkill.trim()] });
    setNewSkill('');
  };

  const deleteSkill = (idx: number) => {
    setResume({ ...resume, skills: resume.skills.filter((_, i) => i !== idx) });
  };

  // Certifications management
  const handleAddCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCert.trim()) return;
    setResume({ ...resume, certifications: [...resume.certifications, newCert.trim()] });
    setNewCert('');
  };

  const deleteCert = (idx: number) => {
    setResume({ ...resume, certifications: resume.certifications.filter((_, i) => i !== idx) });
  };

  // Achievements management
  const handleAddAch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAch.trim()) return;
    setResume({ ...resume, achievements: [...resume.achievements, newAch.trim()] });
    setNewAch('');
  };

  const deleteAch = (idx: number) => {
    setResume({ ...resume, achievements: resume.achievements.filter((_, i) => i !== idx) });
  };

  const handleDownloadResume = () => {
    // Set completed status
    onSetResumeCreated();
    showToast('ATS-friendly placement resume compiled successfully!', 'success');
    
    // Simulate browser printing/download
    window.print();
  };

  return (
    <div className="space-y-8 pb-12 text-left" id="resume-builder-view">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <FileText className="text-blue-600 dark:text-blue-400" />
            ATS Resume Builder
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Build, structure, and customize standard recruiter-approved resumes. Click preview to print/save.
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex bg-gray-100 dark:bg-slate-800 p-1.5 rounded-xl border border-gray-200/50 dark:border-slate-800 shrink-0">
          <button
            onClick={() => setActiveTab('edit')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'edit'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Edit Details
          </button>
          <button
            onClick={() => {
              setActiveTab('preview');
              onSetResumeCreated(); // Automatically mark as initialized
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'preview'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Standard Preview
          </button>
        </div>
      </div>

      {activeTab === 'edit' ? (
        /* Edit Section Form */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl space-y-8 shadow-sm">
            
            {/* Personal Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-400 tracking-wider uppercase font-mono border-b border-gray-100 dark:border-slate-800 pb-2">Personal Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600 dark:text-gray-400">Full Name</label>
                  <input
                    type="text"
                    value={resume.fullName}
                    onChange={(e) => setResume({ ...resume, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600 dark:text-gray-400">Email Address</label>
                  <input
                    type="email"
                    value={resume.email}
                    onChange={(e) => setResume({ ...resume, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600 dark:text-gray-400">Phone Number</label>
                  <input
                    type="text"
                    value={resume.phone}
                    onChange={(e) => setResume({ ...resume, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600 dark:text-gray-400">GitHub Link</label>
                  <input
                    type="text"
                    value={resume.github}
                    onChange={(e) => setResume({ ...resume, github: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs transition"
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[11px] font-bold text-gray-600 dark:text-gray-400">LinkedIn Portfolio</label>
                  <input
                    type="text"
                    value={resume.linkedin}
                    onChange={(e) => setResume({ ...resume, linkedin: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs transition"
                  />
                </div>
              </div>
            </div>

            {/* Education Block list */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-gray-400 tracking-wider uppercase font-mono">Education</h3>
                <button
                  type="button"
                  onClick={addEducation}
                  className="px-2.5 py-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 rounded-lg hover:bg-blue-100/50 transition flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add school
                </button>
              </div>

              {resume.education.map((edu, idx) => (
                <div key={idx} className="p-4 bg-gray-50 dark:bg-slate-950 rounded-2xl space-y-4 relative border border-gray-100 dark:border-slate-800/40">
                  {idx > 0 && (
                    <button
                      onClick={() => deleteEducation(idx)}
                      className="absolute right-3 top-3 p-1 text-gray-400 hover:text-red-500 rounded-lg transition cursor-pointer"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400">Institution / School Name</label>
                      <input
                        type="text"
                        placeholder="State Engineering University"
                        value={edu.school}
                        onChange={(e) => updateEducation(idx, 'school', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400">Degree & Specialization</label>
                      <input
                        type="text"
                        placeholder="Bachelor of Science in IT"
                        value={edu.degree}
                        onChange={(e) => updateEducation(idx, 'degree', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400">Year of Passing / Range</label>
                      <input
                        type="text"
                        placeholder="2022 - 2026"
                        value={edu.year}
                        onChange={(e) => updateEducation(idx, 'year', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400">GPA / Percentage Marks</label>
                      <input
                        type="text"
                        placeholder="9.0 CGPA"
                        value={edu.gpa}
                        onChange={(e) => updateEducation(idx, 'gpa', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Work Experience */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-gray-400 tracking-wider uppercase font-mono">Experience</h3>
                <button
                  type="button"
                  onClick={addExperience}
                  className="px-2.5 py-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 rounded-lg hover:bg-blue-100/50 transition flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add experience
                </button>
              </div>

              {resume.experience.map((exp, idx) => (
                <div key={idx} className="p-4 bg-gray-50 dark:bg-slate-950 rounded-2xl space-y-4 relative border border-gray-100 dark:border-slate-800/40">
                  <button
                    onClick={() => deleteExperience(idx)}
                    className="absolute right-3 top-3 p-1 text-gray-400 hover:text-red-500 rounded-lg transition cursor-pointer"
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400">Company Name</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExperience(idx, 'company', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400">Job Title / Role</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => updateExperience(idx, 'role', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400">Duration Range</label>
                      <input
                        type="text"
                        value={exp.duration}
                        onChange={(e) => updateExperience(idx, 'duration', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-[10px] font-bold text-gray-400">Key Responsibilities / Bullet points</label>
                      <textarea
                        value={exp.desc}
                        onChange={(e) => updateExperience(idx, 'desc', e.target.value)}
                        className="w-full p-3 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-gray-400 tracking-wider uppercase font-mono">Projects</h3>
                <button
                  type="button"
                  onClick={addProject}
                  className="px-2.5 py-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 rounded-lg hover:bg-blue-100/50 transition flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add project
                </button>
              </div>

              {resume.projects.map((proj, idx) => (
                <div key={idx} className="p-4 bg-gray-50 dark:bg-slate-950 rounded-2xl space-y-4 relative border border-gray-100 dark:border-slate-800/40">
                  <button
                    onClick={() => deleteProject(idx)}
                    className="absolute right-3 top-3 p-1 text-gray-400 hover:text-red-500 rounded-lg transition cursor-pointer"
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400">Project Name</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => updateProject(idx, 'title', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400">Technologies Utilized</label>
                      <input
                        type="text"
                        value={proj.tech}
                        onChange={(e) => updateProject(idx, 'tech', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-[10px] font-bold text-gray-400">Project Description</label>
                      <textarea
                        value={proj.desc}
                        onChange={(e) => updateProject(idx, 'desc', e.target.value)}
                        className="w-full p-3 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Side: Skill tags, certs, achievements */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Skills */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
              <h3 className="font-bold text-gray-900 dark:text-white text-xs tracking-wider uppercase font-mono">Technical Skills</h3>
              
              <form onSubmit={handleAddSkill} className="flex gap-2">
                <input
                  type="text"
                  placeholder="React.js, Docker, Java..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  className="flex-grow px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-xs text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </form>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {resume.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border border-blue-100/50 dark:border-blue-900/40"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => deleteSkill(idx)}
                      className="text-blue-400 hover:text-red-500 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
              <h3 className="font-bold text-gray-900 dark:text-white text-xs tracking-wider uppercase font-mono">Certifications</h3>
              
              <form onSubmit={handleAddCert} className="flex gap-2">
                <input
                  type="text"
                  placeholder="AWS Cloud Practitioner..."
                  value={newCert}
                  onChange={(e) => setNewCert(e.target.value)}
                  className="flex-grow px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-xs text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </form>

              <div className="space-y-1.5">
                {resume.certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center px-3 py-2 bg-gray-50 dark:bg-slate-950 text-[11px] font-semibold text-gray-700 dark:text-gray-300 rounded-lg"
                  >
                    <span className="truncate">{cert}</span>
                    <button
                      type="button"
                      onClick={() => deleteCert(idx)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
              <h3 className="font-bold text-gray-900 dark:text-white text-xs tracking-wider uppercase font-mono">Achievements</h3>
              
              <form onSubmit={handleAddAch} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Won college hackathon..."
                  value={newAch}
                  onChange={(e) => setNewAch(e.target.value)}
                  className="flex-grow px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-xs text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </form>

              <div className="space-y-1.5">
                {resume.achievements.map((ach, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center px-3 py-2 bg-gray-50 dark:bg-slate-950 text-[11px] font-semibold text-gray-700 dark:text-gray-300 rounded-lg"
                  >
                    <span className="truncate">{ach}</span>
                    <button
                      type="button"
                      onClick={() => deleteAch(idx)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* Standard Print-ready Preview Section */
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in print:bg-white print:p-0">
          
          <div className="flex justify-end gap-3 print:hidden">
            <button
              onClick={handleDownloadResume}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition shadow-md hover:shadow-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Resume / Print PDF
            </button>
          </div>

          {/* Actual PDF mock layout */}
          <div 
            id="printable-resume-node" 
            className="bg-white text-gray-900 border border-gray-200 p-8 sm:p-12 shadow-2xl rounded-2xl print:shadow-none print:border-none print:rounded-none max-w-full font-serif text-left space-y-8"
          >
            {/* Header */}
            <div className="text-center space-y-2 border-b border-gray-300 pb-5">
              <h1 className="text-3xl font-bold text-gray-950 uppercase tracking-wide">{resume.fullName}</h1>
              <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-gray-600 font-sans font-medium">
                <span>{resume.email}</span>
                <span>•</span>
                <span>{resume.phone}</span>
                <span>•</span>
                <span className="underline">{resume.github}</span>
                <span>•</span>
                <span className="underline">{resume.linkedin}</span>
              </div>
            </div>

            {/* Education Block */}
            {resume.education.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-950 tracking-wider uppercase border-b border-gray-200 pb-1 font-sans">Education</h3>
                <div className="space-y-4">
                  {resume.education.map((edu, i) => (
                    <div key={i} className="flex justify-between items-start text-xs leading-relaxed">
                      <div>
                        <h4 className="font-bold text-gray-900">{edu.school}</h4>
                        <p className="italic text-gray-600">{edu.degree}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-semibold block text-gray-800">{edu.year}</span>
                        <span className="italic font-bold text-blue-800">{edu.gpa}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experience Block */}
            {resume.experience.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-950 tracking-wider uppercase border-b border-gray-200 pb-1 font-sans">Experience</h3>
                <div className="space-y-4">
                  {resume.experience.map((exp, i) => (
                    <div key={i} className="space-y-1 text-xs">
                      <div className="flex justify-between items-start leading-relaxed">
                        <div>
                          <h4 className="font-bold text-gray-900">{exp.company}</h4>
                          <p className="italic font-semibold text-gray-600">{exp.role}</p>
                        </div>
                        <span className="font-semibold text-gray-800 shrink-0">{exp.duration}</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed font-sans">{exp.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects Block */}
            {resume.projects.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-950 tracking-wider uppercase border-b border-gray-200 pb-1 font-sans">Projects</h3>
                <div className="space-y-4">
                  {resume.projects.map((proj, i) => (
                    <div key={i} className="space-y-1 text-xs">
                      <div className="flex justify-between items-start leading-relaxed">
                        <h4 className="font-bold text-gray-900">{proj.title}</h4>
                        <span className="text-[10px] bg-gray-100 font-sans font-bold text-gray-600 px-2 py-0.5 rounded-md shrink-0">{proj.tech}</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed font-sans">{proj.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills & Certifications Side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-200 pt-5">
              
              {/* Left col: Skills */}
              {resume.skills.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-gray-950 tracking-wider uppercase font-sans">Technical Skills</h3>
                  <p className="text-xs text-gray-700 leading-relaxed font-sans">
                    {resume.skills.join(', ')}
                  </p>
                </div>
              )}

              {/* Right col: Achievements/Certs */}
              <div className="space-y-4 text-xs">
                {resume.certifications.length > 0 && (
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-gray-950 tracking-wider uppercase font-sans">Certifications</h3>
                    <ul className="list-disc list-inside text-gray-700 font-sans space-y-0.5 text-[11px]">
                      {resume.certifications.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                  </div>
                )}

                {resume.achievements.length > 0 && (
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-gray-950 tracking-wider uppercase font-sans">Key Achievements</h3>
                    <ul className="list-disc list-inside text-gray-700 font-sans space-y-0.5 text-[11px]">
                      {resume.achievements.map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}
