export interface ExperienceItem {
  role: string;
  company: string;
  location?: string;
  type?: string;
  duration: string;
  isCurrent?: boolean;
  description: string[];
  skills: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export interface CampaignProject {
  title: string;
  category: string;
  status: string;
  tagline: string;
  description: string[];
  deliverables: string[];
  tools: string[];
}
