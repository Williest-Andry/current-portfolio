type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Injecte des données structurées (schema.org) lues par les moteurs de recherche. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // "<" échappé pour éviter toute injection de balise HTML
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
