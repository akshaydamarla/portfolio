export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface ChapterNavItem {
  id: string;
  index: string;
  label: string;
  shortTitle: string;
}

export const CONTACT_EMAIL = "2400030175cse1@gmail.com";

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { id: "email", label: "Email", handle: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
  { id: "linkedin", label: "LinkedIn", handle: "in/akshaydamarla", href: "https://www.linkedin.com/in/akshaydamarla/", external: true },
  { id: "github", label: "GitHub", handle: "github.com/akshaydamarla", href: "https://github.com/akshaydamarla", external: true },
  { id: "leetcode", label: "LeetCode", handle: "klu2400030175", href: "https://leetcode.com/u/klu2400030175/", external: true },
];

export const CHAPTERS: ChapterNavItem[] = [
  { id: "intro", index: "00", label: "Intro", shortTitle: "PRESENCE" },
  { id: "perspective", index: "01", label: "Perspective", shortTitle: "PERSPECTIVE" },
  { id: "work", index: "02", label: "Work", shortTitle: "SELECTED WORK" },
  { id: "toolkit", index: "03", label: "Toolkit", shortTitle: "CAPABILITIES" },
  { id: "journey", index: "04", label: "Journey", shortTitle: "STILL BECOMING" },
  { id: "connect", index: "05", label: "Connect", shortTitle: "NEXT CHAPTER" },
];
