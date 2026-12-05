import type { ExperienceHighlight } from "@/entities/experience";

type ExperienceHighlightsProps = {
  highlights: ExperienceHighlight[];
};

export function ExperienceHighlights({
  highlights,
}: ExperienceHighlightsProps) {
  if (highlights.length === 0) return null;

  return (
    <ul className="mt-4 max-w-4xl list-disc space-y-3 pl-5 text-base leading-relaxed text-body marker:text-muted-foreground sm:text-lg">
      {highlights.map(({ label, text }) => (
        <li key={label}>
          <span className="font-medium text-foreground">{label} :</span> {text}
        </li>
      ))}
    </ul>
  );
}
