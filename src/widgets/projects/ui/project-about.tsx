type ProjectAboutProps = {
  paragraphs: string[];
};

export function ProjectAbout({ paragraphs }: ProjectAboutProps) {
  return (
    <section>
      <h3 className="text-lg font-medium tracking-tight text-foreground">
        À propos
      </h3>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-body sm:text-base">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
