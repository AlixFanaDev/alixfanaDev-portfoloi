import type { Locale, UiDictionary } from '@/types'

export const ui: Record<Locale, UiDictionary> = {
  fr: {
    nav: {
      home: 'Accueil', projects: 'Projets', services: 'Services',
      about: 'À propos',
      experience: 'Expérience',
      skills: 'Compétences',
      education: 'Formation',
      languages: 'Langues',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Bonjour, je suis',
      tagline:
        'Depuis Merzouga, je crée des sites et des outils de réservation pour les entreprises locales et les agences de voyage.',
      availability: 'Ouvert aux opportunités',
      basedIn: 'Merzouga, Maroc',
      scroll: 'Défiler',
    },
    sections: {
      about: 'À propos',
      experience: 'Expérience professionnelle',
      skills: 'Compétences techniques',
      education: 'Formation',
      languages: 'Langues',
      interests: "Centres d'intérêt",
      contact: 'Travaillons ensemble',
    },
    headings: {
      about: {
        title: 'Développeur curieux, orienté détails.',
        body: 'Du prototype Figma au déploiement, je prends en charge la chaîne complète : structure, base de données, interface et finitions. J’aime les bases de code propres, la performance et les animations discrètes qui rendent un produit vivant.',
      },
      experience: {
        title: 'Une trajectoire en construction.',
        body: "Mon parcours s'articule autour de projets concrets, du site vitrine aux plateformes web complètes.",
      },
      skills: {
        title: 'Une boîte à outils complète.',
        body: 'Du front-end au back-end, de la base de données au déploiement — chaque outil a sa place.',
      },
      education: {
        title: 'Ma formation.',
        body: "Un socle technique solide acquis dans le développement digital et les sciences.",
      },
      languages: {
        title: 'Parler le monde.',
        body: 'Cinq langues pour collaborer au-delà des frontières.',
      },
      contact: {
        title: 'Une idée, un projet ou une offre ?',
        body: 'Je suis disponible pour un stage, un poste junior ou une mission freelance. Le plus simple reste un e-mail — je réponds rapidement.',
      },
    },
    cta: {
      viewWork: "Voir mes projets",
      contact: 'Me contacter',
      resume: 'Télécharger le CV',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Envoyer un e-mail',
      call: 'Appeler',
      allRepos: 'Voir tous mes dépôts',
      backToTop: 'Haut de page',
    },
    labels: {
      now: 'En cours',
      stack: 'Technologies',
      native: 'Langue maternelle',
      proficiency: 'Niveau',
      present: 'Aujourd\'hui',
      skills: {
        frontend: 'Frontend',
        backend: 'Backend & Bases de données',
        frameworks: 'Frameworks',
        web: 'Création web',
        design: 'UX / Design',
        pm: 'Gestion de projets',
        office: 'Bureautique',
        systems: 'Systèmes',
      },
      footer: {
        builtWith: 'Conçu et développé par',
        rights: 'Tous droits réservés.',
      },
    },
    a11y: {
      toggleLang: 'Changer de langue',
      toggleMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      theme: 'Thème',
      scrollTop: 'Revenir en haut',
    },
  },
  en: {
    nav: {
      home: 'Home', projects: 'Projects', services: 'Services',
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      education: 'Education',
      languages: 'Languages',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Hello, I am',
      tagline:
        'Based in Merzouga, I build websites and booking tools for local businesses and travel teams.',
      availability: 'Open to opportunities',
      basedIn: 'Merzouga, Morocco',
      scroll: 'Scroll',
    },
    sections: {
      about: 'About',
      experience: 'Professional experience',
      skills: 'Technical skills',
      education: 'Education',
      languages: 'Languages',
      interests: 'Interests',
      contact: "Let's work together",
    },
    headings: {
      about: {
        title: 'A curious developer, obsessed with details.',
        body: 'From the Figma prototype to deployment, I own the whole chain: structure, database, interface and polish. I care about clean codebases, performance and the subtle motion that makes a product feel alive.',
      },
      experience: {
        title: 'A trajectory in the making.',
        body: 'My journey centers on concrete projects, from showcase sites to full web platforms.',
      },
      skills: {
        title: 'A complete toolbox.',
        body: 'From front-end to back-end, database to deployment — every tool has its place.',
      },
      education: {
        title: 'My education.',
        body: 'A solid technical foundation built through digital development and sciences.',
      },
      languages: {
        title: 'Speak the world.',
        body: 'Five languages to collaborate across borders.',
      },
      contact: {
        title: 'Got an idea, a project or a role?',
        body: 'I am available for an internship, a junior position or freelance work. Email is the easiest way to reach me — I answer quickly.',
      },
    },
    cta: {
      viewWork: 'View projects',
      contact: 'Get in touch',
      resume: 'Download resume',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Send an email',
      call: 'Call me',
      allRepos: 'Browse all repositories',
      backToTop: 'Back to top',
    },
    labels: {
      now: 'Current',
      stack: 'Tech stack',
      native: 'Native language',
      proficiency: 'Proficiency',
      present: 'Present',
      skills: {
        frontend: 'Frontend',
        backend: 'Backend & Databases',
        frameworks: 'Frameworks',
        web: 'Web building',
        design: 'UX / Design',
        pm: 'Project management',
        office: 'Office',
        systems: 'Systems',
      },
      footer: {
        builtWith: 'Designed & built by',
        rights: 'All rights reserved.',
      },
    },
    a11y: {
      toggleLang: 'Switch language',
      toggleMenu: 'Open menu',
      closeMenu: 'Close menu',
      theme: 'Theme',
      scrollTop: 'Back to top',
    },
  },
}
