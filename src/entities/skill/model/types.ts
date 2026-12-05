export type SkillDisplay = "tags" | "list";
export type SkillSpan = "full" | "half";

export type SkillCategory = {
  id: string;
  title: string;
  /** "tags" : badges (technologies). "list" : phrases avec coche (notions). */
  display: SkillDisplay;
  /** "full" : pleine largeur. "half" : une demi-largeur sur desktop. */
  span: SkillSpan;
  items: string[];
};
