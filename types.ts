export interface Project {
  id: string;
  title: string;
  company?: string;
  description: string[];
  technologies: string[];
  link?: string;
  type: 'AI/ML' | 'Web Dev' | 'System';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  achievements: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}
