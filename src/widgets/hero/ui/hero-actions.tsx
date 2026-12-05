import { Download } from "lucide-react";
import { profile } from "@/entities/profile";
import { Button } from "@/shared/ui/button";
import { HeroLinks } from "./hero-links";

export function HeroActions() {
  return (
    <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:flex-row sm:items-center sm:gap-8">
      <Button
        size="lg"
        nativeButton={false}
        render={
          <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" />
        }
        className="h-11 w-full gap-2 rounded-full px-6 font-mono text-sm sm:h-12 sm:w-auto sm:px-7"
      >
        Télécharger mon CV
        <Download className="size-4" aria-hidden="true" />
      </Button>
      <HeroLinks />
    </div>
  );
}
