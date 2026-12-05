import { profile } from "@/entities/profile";
import { SITE } from "@/shared/config";
import { Container } from "@/shared/ui/container";
import { CopyrightYear } from "./copyright-year";

export function Footer() {
  return (
    <footer>
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-8 font-mono text-xs text-body sm:py-10 sm:text-sm">
        <p>
          © <CopyrightYear /> / {profile.fullName}
        </p>
        <a
          href={SITE.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Voir le code source
        </a>
      </Container>
    </footer>
  );
}
