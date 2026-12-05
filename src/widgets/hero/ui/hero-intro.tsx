import { profile } from "@/entities/profile";

export function HeroIntro() {
  return (
    <p className="mt-6 text-base leading-relaxed text-body sm:mt-8 sm:text-lg lg:text-xl">
      {profile.intro}
    </p>
  );
}
