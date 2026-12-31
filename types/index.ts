export interface ProjectCardText {
  name: string;
  fact: string;
  time: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  originalTitle?: string;
  type: string;
  tags: string[];
  year: string;
  heroImage: string;
  thumbnail: string;
  overview: string;
  process: string;
  solution: string;
  outcomes: string[];
  card: { en: ProjectCardText; ar: ProjectCardText };
}

export interface ExperienceText {
  role: string;
  company: string;
  yearRange: string;
  description: string;
}

export interface Experience extends ExperienceText {
  id: string;
  ar: ExperienceText;
}
