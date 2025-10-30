
export interface Project {
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Education {
  institution: string;
  degree: string;
  details: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Certification {
  title: string;
  issuer: string;
}

export interface Achievement {
  title: string;
}

export interface Extracurricular {
  role: string;
  organization: string;
  description: string[];
}
