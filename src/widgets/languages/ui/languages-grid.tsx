import { languages } from "@/entities/language";
import { LanguageCard } from "./language-card";

export function LanguagesGrid() {
  return (
    <ul className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-3 sm:gap-6">
      {languages.map((language) => (
        <LanguageCard key={language.id} language={language} />
      ))}
    </ul>
  );
}
