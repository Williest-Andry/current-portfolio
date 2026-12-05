export type ExperienceLink = {
  label: string;
  href: string;
};

export type ExperienceHighlight = {
  label: string;
  text: string;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: ExperienceHighlight[];
  stack: string[];
  link?: ExperienceLink;
  status?: string;
};
