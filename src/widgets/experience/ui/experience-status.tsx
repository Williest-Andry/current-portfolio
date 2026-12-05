type ExperienceStatusProps = {
  status?: string;
};

export function ExperienceStatus({ status }: ExperienceStatusProps) {
  if (!status) return null;

  return (
    <p className="mt-4 font-mono text-xs text-muted-foreground sm:text-sm">
      Statut : {status}
    </p>
  );
}
