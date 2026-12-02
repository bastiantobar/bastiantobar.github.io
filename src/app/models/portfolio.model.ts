export interface ProfileData {
  name: string;
  brand: string;
  role: string;
  degreeTagline: string;
  availability: string;
  location: string;
  bio: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  domain: string;
  languages: { name: string; level: string }[];
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export type StackFilterId = 'all' | 'backend' | 'frontend' | 'apis' | 'devops' | 'ai';

export interface StackCategory {
  id: Exclude<StackFilterId, 'all'>;
  title: string;
  description: string;
  icon: 'server' | 'window' | 'network' | 'database' | 'sparkles';
  skills: string[];
}

export type ExperienceScope = 'all' | 'europa' | 'banca' | 'freelance';

export interface ExperienceItem {
  role: string;
  company: string;
  client?: string;
  location: string;
  period: string;
  current?: boolean;
  scope: Exclude<ExperienceScope, 'all'>;
  scopeLabel: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  title: string;
  badge: string;
  accent: 'blue' | 'emerald' | 'indigo' | 'amber';
  icon: 'shield' | 'cloud' | 'layers' | 'cpu';
  description: string;
  impact: string;
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  shortInstitution: string;
  location: string;
  category: string;
  focus: string;
}

export interface CodeSnippetTab {
  id: string;
  filename: string;
  language: string;
  lines: { key?: string; value?: string; comment?: string }[];
  rawText: string;
}
