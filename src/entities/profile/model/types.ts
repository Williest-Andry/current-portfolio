export type ProfileLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type Profile = {
  firstName: string;
  fullName: string;
  role: string;
  location: string;
  availability: string;
  intro: string;
  cvUrl: string;
  links: ProfileLink[];
};
