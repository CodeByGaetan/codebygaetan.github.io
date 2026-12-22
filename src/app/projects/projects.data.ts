import { Project } from './project.model';

/**
 * Curated projects, in display order. Source of truth for project content.
 */
export const PROJECTS: Project[] = [
  {
    id: 'pagilo',
    name: 'Pagilo',
    type: 'web',
    description: 'Mise en ligne et partage de pages créées avec Claude ou ChatGPT, sans écrire de code.',
    tech: 'Java, Spring Boot, Angular, Docker',
    image: 'projects/pagilo.webp',
    imageAlt: 'Liste des pages publiées par une coach sportive dans Pagilo',
    video: 'projects/pagilo.mp4',
    links: [{ label: 'Voir le site', url: 'https://pagilo.fr' }],
  },
  {
    id: 'intuifit',
    name: 'IntuiFit',
    type: 'mobile',
    description: "Suivi de musculation sur iPhone, où une série s'enregistre en un seul geste.",
    tech: 'iOS, Swift, SwiftUI',
    image: 'projects/intuifit.webp',
    imageAlt: "Écran d'accueil d'IntuiFit avec la liste des séances de musculation",
    video: 'projects/intuifit.mp4',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/fr/app/intuifit-suivi-muscu-rapide/id6777721637' },
      { label: 'Site', url: 'https://codebygaetan.github.io/intuifit-web/fr/#/' },
    ],
  },
  {
    id: 'lector',
    name: 'Lector',
    type: 'web',
    description: 'Suivi de lectures : livres lus et à lire, notes, fil partagé entre amis.',
    tech: 'Java, Spring Boot, Angular, Keycloak, Docker',
    image: 'projects/lector.webp',
    imageAlt: 'Bibliothèque de Lector avec les couvertures et les notes des livres lus',
    video: 'projects/lector.mp4',
    links: [{ label: "Ouvrir l'application", url: 'https://lector.codebygaetan.fr' }],
  },
  {
    id: 'baudy-training',
    name: 'Baudy Training',
    type: 'web',
    description: "Site d'un coach sportif lyonnais, avec tarifs et prise de rendez-vous en ligne.",
    tech: 'Site client',
    image: 'projects/baudy-training.webp',
    imageAlt: "Page d'accueil du site du coach sportif Baudy Training",
    video: 'projects/baudy-training.mp4',
    links: [{ label: 'Voir le site', url: 'https://www.baudytraining.fr' }],
  },
  {
    id: 'removerr',
    name: 'Removerr',
    type: 'web',
    description:
      'Gestion de médiathèque : les films et séries mis à la corbeille sont supprimés après un délai.',
    tech: 'Java, Spring Boot, Angular, Docker',
    image: 'projects/removerr.webp',
    imageAlt: 'Bibliothèque de films dans Removerr, avec la taille de chaque film et le bouton Corbeille',
    video: 'projects/removerr.mp4',
    links: [],
  },
  {
    id: 'fitime',
    name: 'Fitime',
    type: 'mobile',
    description:
      'Ma première application iOS : chrono HIIT et suivi de musculation, avec une version Apple Watch.',
    tech: 'iOS, Swift, SwiftUI',
    image: 'projects/fitime.webp',
    imageAlt: 'Liste des séances dans Fitime',
    video: 'projects/fitime.mp4',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/fr/app/fitime/id6449876288' },
      { label: 'Site', url: 'https://fitime.codebygaetan.fr' },
    ],
  },
];
