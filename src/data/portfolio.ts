export const profile = {
  name: "Bolemen Bissouken Vinny",
  displayName: "BOLEMEN BISSOUKEN VINNY",
  shortName: "Vinny Bolemen",
  firstName: "Vinny",
  initials: "BBV",
  role: "Développeur Mobile · Dart & Flutter",
  level: "Niveau intermédiaire",
  tagline:
    "Développeur mobile passionné, spécialisé en Dart et Flutter. Je conçois des applications fluides et soignées, et je garde un pied dans le web avec React et Laravel. Un intérêt marqué pour la cybersécurité et l'intelligence artificielle.",
  location: "Cameroun · Disponible en remote",
  email: "lionelvinny4@gmail.com",
  phone: "+237 659 478 479",
  phoneHref: "tel:+237659478479",
  whatsapp: "https://wa.me/237659478479",
  github: "https://github.com/lionel780",
  availability: "Ouvert aux missions & collaborations",
  socials: [
    { label: "GitHub", handle: "@lionel780", href: "https://github.com/lionel780" },
    { label: "WhatsApp", handle: "Discuter sur WhatsApp", href: "https://wa.me/237659478479" },
    { label: "Email", handle: "lionelvinny4@gmail.com", href: "mailto:lionelvinny4@gmail.com" },
  ],
};

export const stats = [
  { value: "Licence", label: "Génie Logiciel" },
  { value: "3", label: "Certifications" },
  { value: "4+", label: "Projets réalisés" },
  { value: "Remote", label: "Expérience à distance" },
];

export const marqueeItems = [
  "Dart",
  "Flutter",
  "Firebase",
  "Riverpod",
  "Bloc",
  "SQLite",
  "Android",
  "iOS",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Laravel",
  "PHP",
  "MySQL",
  "APIs REST",
  "GraphQL",
  "Git & GitHub",
  "Python",
  "Cybersécurité",
  "Intelligence artificielle",
];

export type SkillGroup = {
  title: string;
  description: string;
  icon: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Mobile",
    description: "Applications mobiles natives et multiplateformes avec Flutter.",
    icon: "phone",
    skills: ["Dart", "Flutter", "iOS", "Android", "Responsive", "Animations"],
  },
  {
    title: "Web frontend",
    description: "Interfaces réactives et soignées avec React et Tailwind.",
    icon: "layout",
    skills: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML / CSS"],
  },
  {
    title: "Web back-end",
    description: "Applications et APIs structurées avec Laravel.",
    icon: "server",
    skills: ["Laravel", "PHP", "APIs REST", "Eloquent ORM", "Validation", "Auth"],
  },
  {
    title: "Architecture & état",
    description: "Des apps structurées, testables et faciles à faire évoluer.",
    icon: "code",
    skills: ["Riverpod", "Bloc", "Clean Architecture", "MVVM", "Tests", "Navigation"],
  },
  {
    title: "Backend & APIs",
    description: "Connexion aux services et APIs pour des données fiables.",
    icon: "globe",
    skills: ["APIs REST", "Firebase", "GraphQL", "Auth", "JSON", "Validation"],
  },
  {
    title: "Bases de données",
    description: "Modélisation, persistance et cache pour des données fiables.",
    icon: "database",
    skills: ["MySQL", "PostgreSQL", "SQLite", "Hive", "Migrations", "Offline first"],
  },
  {
    title: "Outils & déploiement",
    description: "Un workflow efficace, du développement à la publication.",
    icon: "code",
    skills: ["Git", "GitHub", "Android Studio", "VS Code", "CI/CD", "Stores"],
  },
  {
    title: "Cybersécurité & IA",
    description: "Sécuriser les applications et intégrer des fonctionnalités d'IA.",
    icon: "shield",
    skills: ["Sécurité mobile", "OWASP", "Python", "LLM", "Agents IA", "Bonnes pratiques"],
  },
];

export type Project = {
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  accent: "cobalt" | "lime" | "ink" | "soft";
  featured?: boolean;
  href: string;
};

export const projects: Project[] = [
  {
    title: "Application de gestion financière",
    category: "Mobile · Fintech",
    year: "2025",
    description:
      "Application mobile de suivi de budget : gestion des comptes, catégorisation des dépenses, statistiques et synchronisation cloud.",
    tags: ["Flutter", "Dart", "Firebase", "Riverpod"],
    accent: "cobalt",
    featured: true,
    href: "https://github.com/lionel780",
  },
  {
    title: "Application de Pentest",
    category: "Cybersécurité",
    year: "2025",
    description:
      "Application dédiée aux tests d'intrusion : scan de vulnérabilités, scoring des risques et génération de rapports OWASP.",
    tags: ["Python", "FastAPI", "OWASP", "Docker"],
    accent: "lime",
    featured: true,
    href: "https://github.com/lionel780",
  },
  {
    title: "Assistant IA mobile",
    category: "Intelligence Artificielle",
    year: "2024",
    description:
      "Assistant conversationnel mobile capable de répondre aux besoins métier avec intégration d'API et mémoire contextuelle.",
    tags: ["Flutter", "Dart", "LLM", "API"],
    accent: "ink",
    href: "https://github.com/lionel780",
  },
  {
    title: "Application de suivi de tâches",
    category: "Application mobile",
    year: "2024",
    description:
      "Application de gestion de tâches simple et rapide, avec persistance locale et interface responsive pensée pour le mobile.",
    tags: ["Flutter", "Dart", "Hive", "Android"],
    accent: "soft",
    href: "https://github.com/lionel780",
  },
];

export type Service = {
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    title: "Applications mobiles",
    description:
      "Des applications Flutter complètes, de la première maquette à la publication sur les stores.",
    icon: "phone",
    deliverables: ["Flutter / Dart", "iOS & Android", "Responsive"],
  },
  {
    title: "Sites & applications web",
    description:
      "Des applications web complètes, de la première maquette à la mise en ligne.",
    icon: "layout",
    deliverables: ["React / Next.js", "Laravel", "Responsive"],
  },
  {
    title: "Intégration d'interfaces",
    description:
      "Transformer une maquette en interface fidèle, fluide et agréable.",
    icon: "pen",
    deliverables: ["Flutter", "React", "Animations", "Design system"],
  },
  {
    title: "APIs & back-end",
    description:
      "Des connexions propres et une logique métier solide pour vos applications.",
    icon: "server",
    deliverables: ["APIs REST", "Firebase", "Authentification"],
  },
  {
    title: "Sécurité & IA",
    description:
      "Sécuriser vos applications et explorer l'IA à travers des fonctionnalités concrètes.",
    icon: "shield",
    deliverables: ["Audit mobile", "Agents IA", "Python"],
  },
];

export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
};

export const experiences: Experience[] = [
  {
    period: "Aujourd'hui",
    role: "Développeur Mobile — Intervenant",
    company: "Structures partenaires · Remote",
    description:
      "Interventions à distance pour différentes structures : développement d'applications Flutter, d'interfaces web React, intégration d'APIs et accompagnement technique.",
    tags: ["Flutter", "React", "Laravel", "Remote"],
  },
  {
    period: "Projets personnels",
    role: "Développeur Mobile indépendant",
    company: "Projets personnels",
    description:
      "Conception et déploiement de projets variés : applications mobiles Flutter, sites web React & Laravel, application de pentest et assistant IA.",
    tags: ["Flutter", "React", "Laravel", "Firebase"],
  },
];

export type Education = {
  period: string;
  degree: string;
  detail: string;
  description: string;
};

export const education: Education[] = [
  {
    period: "Licence",
    degree: "Licence Technologique en Génie Logiciel",
    detail: "Enseignement supérieur",
    description:
      "Formation approfondie en génie logiciel : conception, développement et gestion de projets informatiques.",
  },
  {
    period: "DUT",
    degree: "Diplôme Universitaire de Technologie",
    detail: "Enseignement supérieur",
    description:
      "Bases solides en informatique et en développement d'applications.",
  },
  {
    period: "Baccalauréat",
    degree: "Baccalauréat",
    detail: "Enseignement secondaire",
    description:
      "Premier pas vers l'informatique et la programmation.",
  },
];

export type Certification = {
  title: string;
  issuer: string;
};

export const certifications: Certification[] = [
  {
    title: "Certification en Cybersécurité",
    issuer: "Sécurité des applications & des réseaux",
  },
  {
    title: "Certification en Intelligence Artificielle",
    issuer: "IA appliquée & apprentissage automatique",
  },
];

export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#a-propos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Services", href: "#services" },
  { label: "Parcours", href: "#parcours" },
  { label: "Contact", href: "#contact" },
];
