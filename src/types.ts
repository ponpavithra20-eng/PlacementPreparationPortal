export interface UserProfile {
  name: string;
  collegeName: string;
  department: string;
  year: string;
  email: string;
  isLoggedIn: boolean;
  badges: string[];
  achievements: string[];
  leaderboardRank: number;
}

export interface ProgressState {
  completedAptitudeIds: string[]; // e.g. "quant-1"
  solvedCodingProblemIds: string[]; // e.g. "py-easy-1"
  resumeCreated: boolean;
  interviewsRead: string[]; // IDs of interview experiences read
  todayGoalCompleted: boolean;
}

export interface AptitudeQuestion {
  id: string;
  category: 'quantitative' | 'logical' | 'verbal' | 'data';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface AptitudeCategory {
  id: 'quantitative' | 'logical' | 'verbal' | 'data';
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questionCount: number;
  questions: AptitudeQuestion[];
}

export interface CodingProblem {
  id: string;
  language: 'C' | 'C++' | 'Java' | 'Python' | 'JavaScript';
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  constraints: string;
  inputFormat: string;
  outputFormat: string;
  sampleInput: string;
  sampleOutput: string;
  template: string;
  testCases: { input: string; output: string }[];
}

export interface InterviewExperience {
  id: string;
  company: string;
  role: string;
  studentName: string;
  batch: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  verdict: 'Selected' | 'Not Selected';
  experience: string;
  rounds: { name: string; details: string }[];
  tips: string[];
}

export interface CompanyPrep {
  id: string;
  name: string;
  logo: string;
  description: string;
  selectionProcess: string[];
  aptitudeRound: string;
  technicalRound: string;
  hrRound: string;
  faq: { question: string; answer: string }[];
  importantTopics: string[];
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  education: { school: string; degree: string; year: string; gpa: string }[];
  skills: string[];
  projects: { title: string; desc: string; tech: string }[];
  certifications: string[];
  achievements: string[];
  experience: { company: string; role: string; duration: string; desc: string }[];
}
