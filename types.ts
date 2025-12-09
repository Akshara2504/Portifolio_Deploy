export interface Project {
  title: string;
  description: string;
  tech?: string[];
}

export interface Education {
  school: string;
  degree: string;
  grade: string;
  location?: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface ExtraCurricular {
  role: string;
  event: string;
  year?: string;
}

export interface NavItem {
  label: string;
  href: string;
}