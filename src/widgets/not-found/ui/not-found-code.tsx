export function NotFoundCode() {
  return (
    <p className="group flex items-center font-mono text-8xl leading-none font-bold tracking-tighter text-foreground sm:text-9xl">
      <span className="sr-only">Erreur 404</span>
      <span aria-hidden="true">4</span>
      <span
        aria-hidden="true"
        className="mx-2 inline-block size-[0.7em] animate-pulse rounded-full border-[0.1em] border-dashed border-muted-foreground transition-transform duration-700 group-hover:rotate-90 motion-reduce:animate-none motion-reduce:transition-none sm:mx-3"
      />
      <span aria-hidden="true">4</span>
    </p>
  );
}
