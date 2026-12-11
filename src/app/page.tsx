import HeroSection from "@/components/hero/HeroSection";
import PerspectiveStageSection from "@/components/about/PerspectiveStageSection";
import WorkSection from "@/components/projects/WorkSection";
import ToolkitSection from "@/components/skills/ToolkitSection";
import JourneySection from "@/components/achievements/JourneySection";
import ContactSection from "@/components/contact/ContactSection";

/**
 * Minimal 6-chapter Server Component portfolio (Zero Photos, Zero Bloat).
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PerspectiveStageSection />
      <WorkSection />
      <ToolkitSection />
      <JourneySection />
      <ContactSection />
    </>
  );
}
