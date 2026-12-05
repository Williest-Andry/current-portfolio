export type Language = {
  id: string;
  name: string;
  /** Code BCP 47 utilisé pour l'attribut `lang` du mot d'accueil. */
  code: string;
  /** Mot d'accueil affiché en grand (élément décoratif). */
  greeting: string;
  level: string;
};
