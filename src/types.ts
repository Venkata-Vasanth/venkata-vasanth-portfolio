export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  tools: string[];
  imageUrl: string;
  altText: string;
  liveUrl?: string;
  codeUrl?: string;
  docUrl?: string;
  details?: {
    challenge: string;
    action: string;
    result: string;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  descriptionPoints?: string[];
  skills: string[];
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
