export type MilestoneState = "done" | "pending";

export type EducationMilestone = {
  id: string;
  label: string;
  date: string;
  state: MilestoneState;
};

export type Education = {
  id: string;
  degree: string;
  school: string;
  location: string;
  period: string;
  /** Années affichées en filigrane sur la carte (ex. "2023 — 2026"). */
  years: string;
  track: { name: string; focus: string };
  milestones: EducationMilestone[];
  keyCourses: string[];
};
