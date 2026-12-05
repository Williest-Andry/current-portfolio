import { profile } from "@/entities/profile";

export function HeroHeading() {
  return (
    <div>
      <h1
        id="hero-title"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
      >
        Salut, je suis {profile.firstName}.
      </h1>
      <p className="mt-1 text-xl tracking-tight text-muted-foreground sm:text-2xl lg:text-3xl">
        {profile.role} basé à {profile.location}.
      </p>
    </div>
  );
}
