import type { Education } from "@/entities/education";

type EducationHeadingProps = {
  titleId: string;
  education: Pick<
    Education,
    "degree" | "school" | "location" | "period" | "track"
  >;
};

export function EducationHeading({
  titleId,
  education,
}: EducationHeadingProps) {
  const { degree, school, location, period, track } = education;

  return (
    <header>
      <h3
        id={titleId}
        className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
      >
        {degree}
      </h3>
      <p className="mt-2 font-mono text-xs text-muted-foreground sm:text-sm">
        {school} · {location}
      </p>
      <p className="mt-1 font-mono text-xs text-muted-foreground sm:text-sm">
        {period}
      </p>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-body sm:text-lg">
        Parcours{" "}
        <span className="font-medium text-foreground">{track.name}</span> (
        {track.focus}).
      </p>
    </header>
  );
}
