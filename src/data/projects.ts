export type ProjectStatus =
  | "COMPLETED & DEPLOYED"
  | "IN DEVELOPMENT"
  | "ONGOING ACADEMIC"
  | "ACADEMIC TEAM PROJECT";

export interface FeaturedCaseStudy {
  id: string;
  index: string;
  slug: string;
  domain: string;
  title: string;
  summary: string;
  period: string;
  status: ProjectStatus;
  diagramType: "student-portfolio" | "codeversus";
  technologies: string[];
  plannedTechnologies?: string[];
  githubUrl?: string;
  markdownUrl: string;
  attribution: string;
  caseStudy: {
    problem: string;
    idea: string;
    solution: string;
    myRole: string[];
    architecture: string[];
    decisions: { title: string; rationale: string }[];
    statusAndImpact: string;
    plannedRoadmap?: string[];
  };
}

export interface SupportingProject {
  id: string;
  index: string;
  title: string;
  period: string;
  status: ProjectStatus;
  role: string;
  summary: string;
  details: string[];
  technologies: string[];
  githubUrl?: string;
}

export const FEATURED_PROJECTS: FeaturedCaseStudy[] = [
  {
    id: "student-portfolio-platform",
    index: "01",
    slug: "student-portfolio-platform",
    domain: "Product & Backend Architecture",
    title: "Student Portfolio Platform",
    summary:
      "Multi-role showcase connecting Students, Recruiters, and Admins—deployed live and used by 10+ real users.",
    period: "Dec 2025 – Feb 2026",
    status: "COMPLETED & DEPLOYED",
    diagramType: "student-portfolio",
    technologies: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "React", "AWS", "Render", "Vercel"],
    markdownUrl: "/projects/student-portfolio-platform.md",
    attribution:
      "Ownership: I built the Spring Boot backend, JWT/RBAC security, MySQL schema, REST APIs, and deployment. A teammate contributed to the React frontend.",
    caseStudy: {
      problem:
        "Student academic projects live scattered across disconnected repositories and PDFs—leaving students without a clean portfolio and recruiters without structured discovery or feedback workflows.",
      idea:
        "Design a single role-aware system where Students, Recruiters, and Administrators share one verified data model with strict permission boundaries.",
      solution:
        "A deployed full-stack platform supporting authenticated student profiles, project publishing, recruiter portfolio browsing with feedback, and admin user governance.",
      myRole: [
        "Architected the Spring Boot REST API and normalized MySQL database schema.",
        "Implemented stateless JWT authentication and Spring Security RBAC across Student, Admin, and Recruiter roles.",
        "Managed production hosting—first on AWS EC2, S3, and RDS, then migrated to Render and Vercel.",
      ],
      architecture: [
        "React SPA (Vercel) communicating over HTTPS with stateless Spring Boot REST controllers (Render).",
        "Spring Security filter chain verifying signed JWTs and guarding role-scoped endpoints.",
        "Spring Data JPA persistence backed by normalized MySQL entities for users, profiles, projects, and feedback.",
      ],
      decisions: [
        {
          title: "Backend-Enforced JWT + RBAC",
          rationale:
            "Isolated Student, Recruiter, and Admin actions directly in Spring Security so authorization never depends on UI hiding.",
        },
        {
          title: "Cloud Cost Migration (AWS → Render & Vercel)",
          rationale:
            "After validating AWS EC2/S3/RDS deployment, migrated to Render and Vercel to remove recurring cloud costs while keeping the product live.",
        },
      ],
      statusAndImpact:
        "Completed, deployed, and used by 10+ real users—validating multi-role auth, schema design, and full-stack delivery.",
    },
  },
  {
    id: "codeversus",
    index: "02",
    slug: "codeversus",
    domain: "Competitive Systems & Real-Time Direction",
    title: "CodeVersus",
    summary:
      "A 1v1 DSA coding duel arena built backend-first with Java, Spring Boot, PostgreSQL, and Flyway.",
    period: "2026 – In Development",
    status: "IN DEVELOPMENT",
    diagramType: "codeversus",
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Flyway"],
    plannedTechnologies: ["React", "TypeScript", "WebSockets", "Multi-Language Judging"],
    githubUrl: "https://github.com/akshaydamarla/CodeVersus",
    markdownUrl: "/projects/codeversus.md",
    attribution:
      "Status transparency: Backend problem catalogue and initial APIs are in development. Matchmaking, WebSocket state, judging, and the frontend are planned—not yet implemented.",
    caseStudy: {
      problem:
        "Daily DSA practice is mostly solitary; spontaneous 1v1 coding duels with a friend or matched peer under identical constraints are rarely frictionless.",
      idea:
        "Build an on-demand 1v1 duel arena where two developers solve the same algorithmic problem against a shared server-controlled timer via public matchmaking or a private invite link.",
      solution:
        "An evolving backend-first architecture: establishing Flyway-versioned PostgreSQL schemas and problem APIs before layering WebSocket rooms, isolated code judging, and race-safe winner arbitration.",
      myRole: [
        "Independent product architect and backend developer defining the domain model and duel lifecycle.",
        "Building Spring Boot REST problem APIs, JPA entities, and deterministic Flyway PostgreSQL migrations.",
        "Designing server-authoritative timing and transactional winner-lock rules for upcoming real-time phases.",
      ],
      architecture: [
        "In Progress: Spring Boot REST API + Spring Data JPA + PostgreSQL + Flyway versioned migrations.",
        "Planned Real-Time Layer: WebSocket room channels for synchronized match start and server-controlled countdowns.",
        "Planned Judging Layer: Sandboxed execution targeting Java, Python, C, and C++ with race-safe winner resolution.",
      ],
      decisions: [
        {
          title: "Flyway Schema Versioning From Day One",
          rationale:
            "Ensures upcoming duel rooms, submission records, and verdict tables evolve cleanly without manual schema drift.",
        },
        {
          title: "Server-Authoritative Timers & Locks",
          rationale:
            "Eliminates client clock tampering and simultaneous-submission race conditions when arbitrating a 1v1 winner.",
        },
      ],
      statusAndImpact:
        "Actively in development. Backend problem catalogue and initial APIs are underway; matchmaking, WebSockets, judging, and React + TypeScript UI remain upcoming milestones.",
      plannedRoadmap: [
        "Public matchmaking queues & private friend invite links",
        "WebSocket real-time duel state & server-controlled timers",
        "Isolated multi-language judging (Java, Python, C, C++)",
        "Race-safe transactional winner arbitration & React + TypeScript client",
      ],
    },
  },
];

export const SUPPORTING_PROJECTS: SupportingProject[] = [
  {
    id: "multi-tenant-ecommerce",
    index: "03",
    title: "Multi-Tenant E-Commerce Marketplace",
    period: "Ongoing Academic SOA",
    status: "ONGOING ACADEMIC",
    role: "Microservices & Full-Stack Contributor",
    summary:
      "Multi-vendor marketplace exploring Spring Cloud Eureka discovery, API Gateway, and independent User/Product/Order/Vendor services backed by PostgreSQL and React.",
    details: [
      "Service discovery with Eureka and centralized routing via API Gateway.",
      "Dedicated User, Product, Order, and Vendor Spring Boot services with JWT security.",
      "Ongoing academic SOA project—not represented as a production-proven marketplace.",
    ],
    technologies: ["Spring Boot", "Spring Cloud", "Eureka", "API Gateway", "PostgreSQL", "JWT", "React"],
    githubUrl: "https://github.com/akshaydamarla/MultiTenantEcommerce",
  },
  {
    id: "virtual-career-fair",
    index: "04",
    title: "Virtual Career Fair Platform",
    period: "September 2025",
    status: "ACADEMIC TEAM PROJECT",
    role: "Team Lead",
    summary:
      "Academic team platform unifying virtual career fair registration, company booths, recruiter resume collection, and organizer management.",
    details: [
      "Led team coordination, requirement decomposition, and multi-persona workflow design.",
      "Connected student registration, booth exploration, recruiter evaluation, and organizer controls.",
    ],
    technologies: ["Team Leadership", "Role-Based Workflows", "Authentication", "Database Design"],
  },
];
