import { profile } from "@/entities/profile";

export function HeroLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {profile.links.map(({ label, href, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className="font-mono text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
