import { profile } from "@/entities/profile";

export function HeroAvailability() {
  return (
    <p className="mb-6 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground sm:text-sm">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-success" />
      </span>
      {profile.availability}
    </p>
  );
}
