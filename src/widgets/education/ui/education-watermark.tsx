type EducationWatermarkProps = {
  years: string;
};

export function EducationWatermark({ years }: EducationWatermarkProps) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 right-6 hidden select-none font-mono text-6xl font-bold tracking-tighter text-foreground/[0.04] transition-transform duration-500 ease-out group-hover:-translate-x-3 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:block lg:text-8xl"
    >
      {years}
    </span>
  );
}
