export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  technologies: string;
  description: string;
  link: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  image?: string;
}

export interface ResumeData {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  about: string;
  skills: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
}

export const initialResumeData: ResumeData = {
  fullName: '',
  jobTitle: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  about: '',
  skills: '',
  education: [],
  experience: [],
  projects: [],
  certifications: []
};
