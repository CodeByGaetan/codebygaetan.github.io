export type ProjectType = 'web' | 'mobile';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  /** Selects the device frame: plain screen or phone. */
  type: ProjectType;
  description: string;
  tech: string;
  image: string;
  imageAlt: string;
  /** Muted loop shown over the image while the project is active. */
  video?: string;
  /** Empty for a private project. The first link is the main one. */
  links: ProjectLink[];
}
