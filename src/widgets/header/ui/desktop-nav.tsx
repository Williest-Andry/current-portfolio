import { SECTIONS } from "@/shared/config";

export function DesktopNav() {
  return (
    <nav aria-label="Navigation principale" className="hidden md:block">
      <ul className="flex items-center gap-5 lg:gap-6">
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="font-mono text-sm text-foreground underline-offset-4 transition-colors hover:text-muted-foreground hover:underline"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
