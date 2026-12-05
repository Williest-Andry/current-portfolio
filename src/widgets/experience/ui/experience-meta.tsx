type ExperienceMetaProps = {
  company: string;
  location: string;
  period: string;
};

export function ExperienceMeta({
  company,
  location,
  period,
}: ExperienceMetaProps) {
  return (
    <p className="mt-1 font-mono text-xs text-muted-foreground sm:text-sm">
      {[company, location, period].join(" · ")}
    </p>
  );
}
