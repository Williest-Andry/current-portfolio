import type { Language } from "@/entities/language";

type LanguageCardProps = {
  language: Language;
};

export function LanguageCard({ language }: LanguageCardProps) {
  const { name, code, greeting, level } = language;

  return (
    <li className="group flex flex-col rounded-2xl bg-muted p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
      <span
        lang={code}
        aria-hidden="true"
        className="text-3xl font-bold tracking-tight text-foreground transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:text-4xl"
      >
        {greeting}
      </span>

      <span
        aria-hidden="true"
        className="mt-3 block h-0.5 w-8 rounded-full bg-foreground transition-all duration-300 group-hover:w-16 motion-reduce:transition-none motion-reduce:group-hover:w-8"
      />

      <h3 className="mt-6 text-xl font-medium tracking-tight text-foreground">
        {name}
      </h3>
      <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm">
        {level}
      </p>
    </li>
  );
}
