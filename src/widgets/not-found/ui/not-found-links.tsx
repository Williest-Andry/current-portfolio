import Link from "next/link";
import { SECTIONS } from "@/shared/config";

export function NotFoundLinks() {
  const sections = SECTIONS.filter(({ id }) => id !== "presentation");

  return (
    <nav aria-label="Sections du site" className="mt-10">
      <p className="font-mono text-xs text-muted-foreground sm:text-sm">
        Ou aller directement à :
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <Link
              href={`/#${id}`}
              className="font-mono text-sm text-foreground underline-offset-4 transition-colors hover:text-muted-foreground hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
