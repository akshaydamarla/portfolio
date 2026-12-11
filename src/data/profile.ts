export type ArtifactMode = "structure" | "ripples" | "logic";

export interface PerspectiveItem {
  id: ArtifactMode;
  index: string;
  tabLabel: string;
  monolithWord: string;
  headline: string;
  description: string;
  steps: { num: string; label: string }[];
  proof: string;
}

export interface SkillRow {
  code: string;
  category: string;
  items: string[];
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://akshaydamarla.dev";

export const PROFILE = {
  displayName: "Akshay Damarla",
  fullName: "Damarla Akshaya Naga Sai Kalyan",
  roleKicker: "ENGINEER · BUILDER · LEARNER",
  locationTag: "INDIA · KL UNIVERSITY",
  heroStatement: "I design systems, build full-stack products, and turn hard problems into clarity.",
  heroSubnote:
    "B.Tech CSE undergraduate (Honors in Generative AI & ML) focused on Java backend architecture, React full-stack delivery, and product-minded engineering.",
  heroMetrics: [
    { value: "9.69", label: "CGPA · 3rd University Topper (2024–25, 9.91)" },
    { value: "500+", label: "DSA Problems Solved (385+ on LeetCode)" },
    { value: "10+", label: "Users on Deployed Student Portfolio Platform" },
    { value: "AWS", label: "Certified Cloud Practitioner (CLF-C02)" },
  ],
  origin: {
    leadLine: "Code is the starting point.",
    accentLine: "Systems that solve real problems are the point.",
    summary:
      "Before choosing frameworks or tables, I map who uses the system, which permissions separate roles, and what trade-offs matter in production—then build clean Java, Spring Boot, PostgreSQL, and React software around those boundaries.",
  },
  perspectives: [
    {
      id: "structure",
      index: "01 / 03",
      tabLabel: "Build",
      monolithWord: "STRUCTURE",
      headline: "Give an idea structure.",
      description:
        "Backend architectures, JWT/RBAC boundaries, and relational schemas that connect user needs directly to deployed software.",
      steps: [
        { num: "01", label: "Map user roles" },
        { num: "02", label: "Model clean schemas" },
        { num: "03", label: "Ship & optimize cost" },
      ],
      proof: "Owned Spring Boot, JWT/RBAC, MySQL & AWS → Render/Vercel migration on Student Portfolio Platform.",
    },
    {
      id: "logic",
      index: "02 / 03",
      tabLabel: "Architect",
      monolithWord: "LOGIC",
      headline: "Reason through constraints.",
      description:
        "Algorithmic discipline and backend-first concurrency thinking applied to multi-service systems and competitive 1v1 duels.",
      steps: [
        { num: "01", label: "Isolate edge cases" },
        { num: "02", label: "Enforce invariants" },
        { num: "03", label: "Version every schema" },
      ],
      proof: "500+ DSA solutions (385+ LeetCode), NPTEL Algorithms Elite (61%), and Flyway-migrated CodeVersus APIs.",
    },
    {
      id: "ripples",
      index: "03 / 03",
      tabLabel: "Share",
      monolithWord: "RIPPLES",
      headline: "Make complexity click.",
      description:
        "Continuous exploration across cloud engineering and generative AI—leading academic teams and documenting architecture clearly.",
      steps: [
        { num: "01", label: "Study fundamentals" },
        { num: "02", label: "Lead team workflows" },
        { num: "03", label: "Document honestly" },
      ],
      proof: "Team Lead on Virtual Career Fair, AWS Certified Cloud Practitioner, and NPTEL ML Elite (67%).",
    },
  ] as PerspectiveItem[],
  skills: [
    { code: "01", category: "Languages", items: ["Java", "SQL", "C"] },
    {
      code: "02",
      category: "Backend & Security",
      items: [
        "Spring Boot",
        "Spring Security",
        "JWT Authentication",
        "REST APIs",
        "Spring Data JPA",
        "RBAC",
        "Spring Cloud & Eureka",
      ],
    },
    {
      code: "03",
      category: "Frontend",
      items: ["React.js", "HTML", "CSS", "Vite", "Axios", "React Router"],
    },
    { code: "04", category: "Databases", items: ["MySQL", "PostgreSQL", "Flyway"] },
    {
      code: "05",
      category: "Cloud & Delivery",
      items: ["AWS (EC2, S3, RDS)", "Vercel", "Render", "Git & GitHub", "Postman", "Maven"],
    },
    {
      code: "06",
      category: "CS Fundamentals",
      items: ["Data Structures & Algorithms", "Object-Oriented Programming", "API Design", "System Modeling"],
    },
  ] as SkillRow[],
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "KL University",
    period: "2024 – 2028",
    honors: "Honors in Generative AI & Machine Learning",
    cgpa: "9.69 / 10",
  },
  availability: {
    status: "OPEN TO INTERNSHIPS & ENTRY-LEVEL ROLES",
    roles: ["Full-Stack", "Java Backend", "Software Engineering", "Cloud Engineering"],
  },
};
