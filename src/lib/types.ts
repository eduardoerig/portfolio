import type { SkillIconData } from "@/lib/skillIconData";

export type Profile = {
  name: string;
  role: string;
  summary: string;
  openToWork: boolean;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  photoPath: string | null;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  stack: string[];
  url: string | null;
  imagePath: string | null;
  metric: string | null;
};

export type Experience = {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  current: boolean;
};

// null = sem rótulo.
export type SkillLevel = "learning" | "intermediate" | null;
// icon: decidido no servidor (lib/skillIcons); sem ele, o componente usa o plano B (ícone por assunto ou iniciais).
export type Skill = { id: number; name: string; group: string; level: SkillLevel; icon?: SkillIconData };

export type Education = {
  id: number;
  course: string;
  school: string;
  period: string;
  note: string | null;
};

export type Portfolio = {
  profile: Profile;
  projects: Project[];
  experiences: Experience[];
  skills: Skill[];
  education: Education[];
};
