export interface Skill {
  name: string;
  percentage: number;
  description: string;
  bullets: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  topSkill: string;
  initials: string;
  href?: string;
  bio?: string;
  skills?: Skill[];
}

export const team: TeamMember[] = [
  {
    name: "Ognjen Lukajić",
    role: "Lead Engineer",
    topSkill: "Full-Stack Architektur",
    initials: "OL",
    href: "/pages/ognjen.html",
  },
  {
    name: "Caner Karaca",
    role: "Team-Mitglied",
    topSkill: "Frontend Development",
    initials: "CK",
    href: "/pages/caner.html",
    bio: "Frontend-Entwickler mit Faible für saubere Interfaces, Performance und barrierefreie Interaktionen.",
    skills: [
      {
        name: "JavaScript / TypeScript",
        percentage: 95,
        description:
          "Umfassende Erfahrung in der Entwicklung moderner Webanwendungen mit JavaScript und TypeScript. Beherrschung von ES6+ Features, asynchroner Programmierung und fortgeschrittenen Patterns.",
        bullets: [
          "React, Vue.js, Angular Frameworks",
          "Node.js Backend-Entwicklung",
          "TypeScript für type-safe Code",
          "Testing mit Jest, Cypress",
        ],
      },
      {
        name: "Python",
        percentage: 90,
        description:
          "Starke Kenntnisse in Python für Data Science, Automation und Backend-Entwicklung. Erfahrung mit verschiedenen Libraries und Frameworks.",
        bullets: [
          "Django, Flask Web Frameworks",
          "Pandas, NumPy für Data Analysis",
          "Machine Learning mit TensorFlow, PyTorch",
          "Automation und Scripting",
        ],
      },
      {
        name: "React / Next.js",
        percentage: 88,
        description:
          "Expertise in der Entwicklung von React-Anwendungen mit modernen Patterns und Best Practices. Erfahrung mit Next.js für SSR und SSG.",
        bullets: [
          "Hooks, Context API, Redux",
          "Next.js für Production-Apps",
          "Performance Optimization",
          "Component Libraries (Material UI, Tailwind)",
        ],
      },
      {
        name: "Docker / Kubernetes",
        percentage: 82,
        description:
          "Praktische Erfahrung mit Containerisierung und Orchestrierung für skalierbare Anwendungen.",
        bullets: [
          "Docker Container Management",
          "Kubernetes Cluster Setup",
          "CI/CD Pipelines mit GitLab, GitHub Actions",
          "Microservices Architecture",
        ],
      },
      {
        name: "SQL / Datenbanken",
        percentage: 85,
        description:
          "Fundiertes Wissen in Datenbankdesign, Abfrageoptimierung und Datenmodellierung.",
        bullets: [
          "PostgreSQL, MySQL, MongoDB",
          "Complex Queries und Joins",
          "Database Optimization",
          "ORMs (Prisma, Sequelize)",
        ],
      },
      {
        name: "Git / Version Control",
        percentage: 92,
        description:
          "Professionelle Nutzung von Git für kollaborative Entwicklung und Code-Management.",
        bullets: [
          "Branching Strategies (Git Flow)",
          "Pull Requests und Code Review",
          "Git Hooks und Automation",
          "Conflict Resolution",
        ],
      },
      {
        name: "AWS / Cloud Services",
        percentage: 78,
        description:
          "Erfahrung mit Cloud-Infrastruktur und serverless Architekturen auf AWS.",
        bullets: [
          "EC2, S3, Lambda, RDS",
          "Serverless mit API Gateway",
          "IaC mit Terraform",
          "Cloud Security Best Practices",
        ],
      },
      {
        name: "UI/UX Design",
        percentage: 75,
        description:
          "Grundlagen in User Interface und User Experience Design für benutzerfreundliche Anwendungen.",
        bullets: [
          "Figma, Adobe XD",
          "Responsive Design Principles",
          "Accessibility (WCAG)",
          "Design Systems",
        ],
      },
    ],
  },
  {
    name: "Paraskewas Katsanos",
    role: "Team-Mitglied",
    topSkill: "Backend Development",
    initials: "PK",
    href: "/pages/paraskewas.html",
  },
  {
    name: "Michail Papageorgiou",
    role: "Team-Mitglied",
    topSkill: "DevOps & Infrastruktur",
    initials: "MP",
    href: "/pages/michail.html",
  },
  {
    name: "Zeynep Sözer",
    role: "Team-Mitglied",
    topSkill: "Quality Assurance",
    initials: "ZS",
  },
];

export default team;
