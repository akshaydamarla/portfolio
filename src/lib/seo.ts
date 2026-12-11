import type { Metadata } from "next";
import { PROFILE, SITE_URL } from "@/data/profile";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.displayName} — Product-Minded Software Engineer & Full-Stack Builder`,
    template: `%s | ${PROFILE.displayName}`,
  },
  description:
    "Forged in Logic — Minimal personal portfolio of Akshay Damarla (Damarla Akshaya Naga Sai Kalyan). B.Tech CSE student at KL University (9.69 CGPA, GenAI & ML Honors), Java & Spring Boot backend developer, and AWS Certified Cloud Practitioner.",
  keywords: [
    "Akshay Damarla",
    "Damarla Akshaya Naga Sai Kalyan",
    "Java Backend Developer",
    "Spring Boot Developer",
    "Full-Stack Developer",
    "KL University Computer Science",
    "CodeVersus",
    "Student Portfolio Platform",
    "AWS Certified Cloud Practitioner",
  ],
  authors: [{ name: PROFILE.displayName, url: SITE_URL }],
  creator: PROFILE.displayName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: PROFILE.displayName,
    title: `${PROFILE.displayName} — Forged in Logic | Product-Minded Engineer`,
    description: PROFILE.heroStatement,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.displayName} — Product-Minded Software Engineer`,
    description: PROFILE.heroStatement,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};
