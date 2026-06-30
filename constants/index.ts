import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

export const SKILL_DATA = [
  { skill_name: "TypeScript", image: "ts.png", width: 80, height: 80 },
  { skill_name: "JavaScript", image: "js.png", width: 65, height: 65 },
  { skill_name: "React", image: "react.png", width: 80, height: 80 },
  { skill_name: "Next.js", image: "next.png", width: 80, height: 80 },
  { skill_name: "Tailwind CSS", image: "tailwind.png", width: 80, height: 80 },
  { skill_name: "Node.js", image: "node.png", width: 80, height: 80 },
  { skill_name: "C++", image: "cplusplus.png", width: 70, height: 70 },
  { skill_name: "C", image: "c.png", width: 70, height: 70 },
  { skill_name: "Arduino", image: "arduino.png", width: 75, height: 75 },
  { skill_name: "Git", image: "git.png", width: 70, height: 70 },
] as const;

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/ThomasC-Banks",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/thomas-cord%C3%A9-08692a278/",
  },
] as const;

export const FRONTEND_SKILL = [
  { skill_name: "HTML", image: "html.png", width: 80, height: 80 },
  { skill_name: "CSS", image: "css.png", width: 80, height: 80 },
  { skill_name: "JavaScript", image: "js.png", width: 65, height: 65 },
  { skill_name: "TypeScript", image: "ts.png", width: 80, height: 80 },
  { skill_name: "React", image: "react.png", width: 80, height: 80 },
  { skill_name: "Next.js", image: "next.png", width: 80, height: 80 },
  { skill_name: "Tailwind CSS", image: "tailwind.png", width: 80, height: 80 },
  { skill_name: "Framer Motion", image: "framer.png", width: 80, height: 80 },
] as const;

export const BACKEND_SKILL = [
  { skill_name: "Node.js", image: "node.png", width: 80, height: 80 },
  { skill_name: "Express.js", image: "express.png", width: 80, height: 80 },
  { skill_name: "MongoDB", image: "mongodb.png", width: 40, height: 40 },
  { skill_name: "PostgreSQL", image: "postgresql.png", width: 70, height: 70 },
] as const;

export const FULLSTACK_SKILL = [
  { skill_name: "React Native", image: "reactnative.png", width: 70, height: 70 },
  { skill_name: "C", image: "c.png", width: 70, height: 70 },
  { skill_name: "C++", image: "cplusplus.png", width: 70, height: 70 },
  { skill_name: "Arduino", image: "arduino.png", width: 75, height: 75 },
] as const;

export const OTHER_SKILL = [
  { skill_name: "Git", image: "git.png", width: 70, height: 70 },
  { skill_name: "Docker", image: "docker.png", width: 70, height: 70 },
  { skill_name: "Figma", image: "figma.png", width: 50, height: 50 },
] as const;

export const PROJECTS = [
  {
    title: "Trello Fullstack",
    description:
      "Application de gestion de tâches fullstack avec tableau Kanban collaboratif et attribution des tâches en équipe.",
    longDescription:
      "Application de gestion de tâches développée de bout en bout. Modélisation de la base de données avec MariaDB et développement d'une API REST sécurisée (JWT, gestion des rôles) avec NestJS. Interface web responsive en Next.js intégrant un tableau Kanban collaboratif et l'attribution des tâches en équipe.",
    image: "/projects/project-1.png",
    tags: ["NestJS", "Next.js", "MariaDB", "JWT"],
    link: "https://github.com/ThomasC-Banks/Projet-full-stack-Trello",
    demo: "",
  },
  {
    title: "EtnaFlix",
    description:
      "Application mobile multiplateforme de catalogue de films, avec recherche en temps réel et données issues de l'API TMDB.",
    longDescription:
      "Application mobile multiplateforme développée en React Native et déployée via Expo Go. Intégration de l'API TMDB pour afficher dynamiquement films, affiches et notes, avec une navigation fluide et une recherche en temps réel.",
    image: "/projects/project-2.png",
    tags: ["React Native", "Expo", "API TMDB"],
    link: "https://github.com/ThomasC-Banks/Projet-application-mobile-catalogue-de-film-",
    demo: "",
  },
  {
    title: "Documentation API",
    description:
      "API REST CRUD de gestion d'utilisateurs avec documentation technique complète via Swagger.",
    longDescription:
      "Développement d'une API REST CRUD de gestion d'utilisateurs avec NestJS, TypeORM et MariaDB. Documentation technique complète via Swagger pour tester et valider les endpoints.",
    image: "/projects/project-3.png",
    tags: ["NestJS", "TypeORM", "MariaDB", "Swagger"],
    link: "",
    demo: "",
  },
  {
    title: "Robot Araignée Dansante",
    description:
      "Robot araignée à 4 pattes articulées imprimées en 3D, piloté par 8 servo-moteurs via un ESP32.",
    longDescription:
      "Conception et assemblage d'un robot araignée à 4 pattes articulées, avec support et pattes imprimés en 3D, piloté par 8 servo-moteurs via un ESP32. Programmation de chorégraphies et de séquences de mouvements synchronisés, gestion de la cinématique des pattes et coordination des servo-moteurs.",
    image: "/projects/project-4.png",
    tags: ["ESP32", "C++", "Servo-moteurs", "Impression 3D"],
    link: "https://github.com/ThomasC-Banks/SpiderBot",
    demo: "",
  },
  {
    title: "Voiture Autonome Anti-Obstacles",
    description:
      "Véhicule autonome sur Arduino qui détecte les obstacles par ultrason et adapte sa trajectoire en temps réel.",
    longDescription:
      "Développement d'un véhicule autonome sur Arduino, équipé d'un capteur ultrason pour la détection d'obstacles en temps réel. Le véhicule analyse son environnement et adapte automatiquement sa trajectoire pour éviter les objets. Programmation de la logique de navigation et gestion des moteurs DC.",
    image: "/projects/project-5.png",
    tags: ["Arduino", "C++", "Capteur ultrason", "Moteurs DC"],
    link: "https://github.com/ThomasC-Banks/RobotCar",
    demo: "",
  },
  {
    title: "Refonte Intranet UI/UX",
    description:
      "Refonte UX de l'intranet de l'école, en équipe : wireframes et maquettes haute fidélité sur Figma.",
    longDescription:
      "Projet d'équipe de refonte de l'intranet étudiant de l'école, selon une démarche UX centrée utilisateur. Analyse de l'existant, conception de wireframes puis de maquettes haute fidélité sur Figma, réalisation d'un prototype interactif et itérations successives suite aux retours des utilisateurs.",
    image: "/projects/project-7.png",
    tags: ["Figma", "UX / UI", "Maquettage", "Travail d'équipe"],
    link: "",
    demo: "",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Liens",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/ThomasC-Banks",
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/thomas-cord%C3%A9-08692a278/",
      },
    ],
  },
  {
    title: "Navigation",
    data: [
      { name: "À propos", icon: null, link: "#about-me" },
      { name: "Compétences", icon: null, link: "#skills" },
      { name: "Projets", icon: null, link: "#projects" },
    ],
  },
  {
    title: "Contact",
    data: [
      {
        name: "Me contacter",
        icon: null,
        link: "https://www.linkedin.com/in/thomas-cord%C3%A9-08692a278/",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  { title: "À propos", link: "#about-me" },
  { title: "Projets", link: "#projects" },
  { title: "Compétences", link: "#skills" },
  { title: "Parcours", link: "#parcours" },
  { title: "Contact", link: "#contact" },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/ThomasC-Banks",
};

export const SKILL_LEVELS = [
  {
    category: "Frontend",
    skills: [
      { name: "Next.js", level: 80 },
      { name: "TypeScript", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "Figma", level: 70 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "NestJS", level: 80 },
      { name: "Python", level: 75 },
      { name: "Go", level: 60 },
      { name: "TypeORM", level: 75 },
      { name: "MariaDB", level: 75 },
      { name: "Swagger", level: 70 },
    ],
  },
  {
    category: "Robotique & Embarqué",
    skills: [
      { name: "C / C++", level: 80 },
      { name: "Arduino", level: 80 },
      { name: "ESP32", level: 75 },
      { name: "Capteurs & servo-moteurs", level: 75 },
    ],
  },
  {
    category: "Mobile & Outils",
    skills: [
      { name: "React Native", level: 70 },
      { name: "Git", level: 80 },
    ],
  },
] as const;

// Frise chronologique unique (du plus ancien au plus récent)
export const PARCOURS = [
  {
    kind: "Formation",
    title: "Bac STMG SIG",
    subtitle: "Lycée Olympes de Gouges",
    period: "2018",
    detail: "Sciences et technologies du management et de la gestion.",
  },
  {
    kind: "Formation",
    title: "BTS MCO",
    subtitle: "Lycée Jules Siegfried",
    period: "2021",
    detail: "Management commercial opérationnel.",
  },
  {
    kind: "Expérience",
    title: "Stockiste",
    subtitle: "Courir Noisy-le-Grand",
    period: "2022 - 2024",
    detail:
      "Réception et contrôle des livraisons, organisation de la réserve, gestion des flux de stock et réalisation des inventaires mensuels.",
  },
  {
    kind: "Expérience",
    title: "Responsable d'équipe",
    subtitle: "Courir Noisy-le-Grand / Marseille",
    period: "2024 - 2025",
    detail:
      "Animation du point de vente, suivi des objectifs et actions terrain, participation aux recrutements et à l'intégration des nouveaux membres de l'équipe.",
  },
  {
    kind: "Formation",
    title: "ETNA",
    subtitle: "Ivry-sur-Seine en cours",
    period: "2025 - 2030",
    detail:
      "Developpement fullstack & systèmes embarqués. Reconversion vers l'informatique, actuellement en 2ᵉ année.",
  },
] as const;
