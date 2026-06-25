export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  jobTitle: string;
  website: string;
  linkedin: string;
  photo: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
}

export type Template = "classic" | "modern" | "minimal" | "elegant" | "creative";

export interface CV {
  id: string;
  title: string;
  personalInfo: PersonalInfo;
  professionalSummary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  languages: LanguageItem[];
  template: Template;
  font: string;
  primaryColor: string;
  createdAt: string;
  updatedAt: string;
}

export type Language = "en" | "fr";

export type Theme = "light" | "dark";
