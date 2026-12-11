import { PROFILE, SITE_URL } from "@/data/profile";
import { FEATURED_PROJECTS } from "@/data/projects";
import { SOCIAL_LINKS } from "@/data/socialLinks";

export function buildStructuredData() {
  const sameAs = SOCIAL_LINKS.filter((l) => l.external).map((l) => l.href);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: PROFILE.displayName,
        description: PROFILE.heroStatement,
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${PROFILE.displayName} — Personal Portfolio`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.displayName,
        alternateName: PROFILE.fullName,
        url: SITE_URL,
        description: PROFILE.heroStatement,
        email: "mailto:2400030175cse1@gmail.com",
        alumniOf: { "@type": "CollegeOrUniversity", name: "KL University" },
        knowsAbout: [
          "Java",
          "Spring Boot",
          "Spring Security",
          "JWT Authentication",
          "REST APIs",
          "React.js",
          "MySQL",
          "PostgreSQL",
          "Amazon Web Services",
          "Data Structures and Algorithms",
          "Generative AI and Machine Learning",
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "AWS Certified Cloud Practitioner (CLF-C02)",
            recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "NPTEL Design and Analysis of Algorithms (Elite)",
            recognizedBy: { "@type": "Organization", name: "NPTEL" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "NPTEL Introduction to Machine Learning (Elite)",
            recognizedBy: { "@type": "Organization", name: "NPTEL" },
          },
        ],
        sameAs,
      },
      ...FEATURED_PROJECTS.map((project) => ({
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#project-${project.slug}`,
        name: project.title,
        description: project.caseStudy.solution,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        author: { "@id": `${SITE_URL}/#person` },
        ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
        programmingLanguage: project.technologies,
      })),
    ],
  };
}
