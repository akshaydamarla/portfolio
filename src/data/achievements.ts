export interface TimelineMilestone {
  year: string;
  headline: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "2024",
    headline: "Entered KL University · B.Tech CSE",
    detail:
      "Began Honors in Generative AI & ML after scoring 93.9% in Intermediate (Narayana Jr. College) and 92% in Class X.",
  },
  {
    year: "2025",
    headline: "3rd Academic Topper & Team Lead",
    detail:
      "Ranked 3rd university-wide (9.91 CGPA), earned NPTEL ML Elite (67%), and led the Virtual Career Fair team project.",
  },
  {
    year: "2026",
    headline: "Shipped Live Software & AWS Certified",
    detail:
      "Deployed Student Portfolio Platform (10+ users), passed 500+ DSA problems, earned AWS CLF-C02 & NPTEL DAA Elite (61%), and began CodeVersus.",
  },
  {
    year: "NEXT",
    headline: "Production Engineering Internships",
    detail:
      "Ready to contribute to real-world Full-Stack, Java Backend, and Cloud teams while growing end-to-end product judgment.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "AWS Certified Cloud Practitioner (CLF-C02)", issuer: "Amazon Web Services", date: "May 2026" },
  { title: "Design and Analysis of Algorithms — Elite (61%)", issuer: "NPTEL", date: "Mar 2026" },
  { title: "Introduction to Machine Learning — Elite (67%)", issuer: "NPTEL", date: "Nov 2025" },
  { title: "Prompt Design in Vertex AI Skill Badge", issuer: "Google Cloud", date: "May 2026" },
  { title: "Inspect Rich Documents with Gemini Multimodality & Multimodal RAG", issuer: "Google Cloud", date: "May 2026" },
  { title: "AWS Academy Graduate – Cloud Foundations", issuer: "AWS Academy", date: "Mar 2026" },
  { title: "Essentials Automation Certification – 2024", issuer: "Automation Anywhere", date: "Feb 2026" },
];
