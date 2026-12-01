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
  { value: "6", label: "Projets réalisés" },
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
    title: "Boutika — Gestion PME CEMAC",
    category: "Next.js · Fintech",
    year: "2026",
    description:
      "Application de gestion pour les PME de la zone CEMAC : boutiques multiples, stock en temps réel, caisse, facturation, paiements Mobile Money (MTN MoMo / Orange Money) et exports PDF/CSV.",
    tags: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS"],
    accent: "cobalt",
    featured: true,
    href: "https://github.com/lionel780/CRM",
  },
  {
    title: "PTaaS — Pentest as a Service",
    category: "Cybersécurité · SaaS",
    year: "2026",
    description:
      "Plateforme de validation de sécurité continue : essaim d'agents autonomes (Web, réseau, exploit, LLM), preuve d'exploitabilité et rapports prêts pour les audits NIS2, ISO 27001 et DORA.",
    tags: ["Python", "FastAPI", "Agents IA", "OWASP"],
    accent: "lime",
    featured: true,
    href: "https://github.com/lionel780/ptaas",
  },
  {
    title: "Her Special Day",
    category: "Web · Expérience",
    year: "2026",
    description:
      "Expérience web interactive et scénarisée pour célébrer un anniversaire : portes à révéler, messages, lettre, wishlist, confettis et ambiance sonore.",
    tags: ["Next.js", "React", "CSS", "Animations"],
    accent: "ink",
    href: "https://github.com/lionel780/her-special-day",
  },
  {
    title: "Dream Team Beach Academy",
    category: "Site vitrine",
    year: "2026",
    description:
      "Site vitrine pour une académie de beach : présentation de l'établissement, équipe, galerie et carrousel animé, avec un design responsive déployé sur Vercel.",
    tags: ["HTML", "Tailwind CSS", "JavaScript", "Vercel"],
    accent: "soft",
    href: "https://github.com/lionel780/Dream_team",
  },
  {
    title: "Todo List",
    category: "Application web",
    year: "2026",
    description:
      "Application de gestion de tâches développée avec Next.js et TypeScript, avec une interface simple et réactive, déployée sur Vercel.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    accent: "cobalt",
    href: "https://github.com/lionel780/todo-list",
  },
  {
    title: "Réseau Académique",
    category: "Laravel · Réseau social",
    year: "2025",
    description:
      "Réseau social académique avec authentification JWT, messagerie et gestion des utilisateurs, construit avec Laravel, Blade et MySQL.",
    tags: ["Laravel", "PHP", "Blade", "JWT"],
    accent: "lime",
    href: "https://github.com/lionel780/reseau-academique",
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
