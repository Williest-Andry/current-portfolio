import { Container } from "@/shared/ui/container";
import { NotFoundActions } from "./not-found-actions";
import { NotFoundCode } from "./not-found-code";
import { NotFoundLinks } from "./not-found-links";

export function NotFound() {
  return (
    <main className="flex min-h-svh flex-1 items-center py-16">
      <Container>
        <NotFoundCode />
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Page introuvable.
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Cette page n&apos;existe pas ou a été déplacée.
        </p>
        <NotFoundActions />
        <NotFoundLinks />
      </Container>
    </main>
  );
}
