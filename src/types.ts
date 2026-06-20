export interface Skill {
  name: string;
  category: 'qa' | 'dev' | 'research' | 'tools';
  rating: number; // 1-5 or percentage
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: 'professional' | 'academic';
  description: string[];
  skillsUsed: string[];
  achievements?: string[];
}

export interface AcademicProject {
  title: string;
  type: 'M.Sc. Thesis' | 'B.Sc. Thesis';
  institution: string;
  grade?: string;
  summary: string;
  methodology: string[];
  metrics: { label: string; value: string }[];
  icon: string;
}

export interface BugSimulation {
  id: string;
  component: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  stepsToReproduce: string[];
  found: boolean;
  hint: string;
}

export interface FormSubmission {
  id: string;
  name: string;
  email: string;
  role: string;
  message: string;
  timestamp: string;
}
