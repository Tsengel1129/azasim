import {
  AudienceSection,
  CtaBand,
  TestimonialsSection,
  TrainingBand,
} from "@/components/landing/audience-community";
import { LandingFooter } from "@/components/landing/footer";
import { LandingHero } from "@/components/landing/hero";
import { LandingNavbar } from "@/components/landing/navbar";
import { PricingSection } from "@/components/landing/pricing";
import {
  FeaturesSection,
  KpiSection,
  PipelineSection,
  SimulationSection,
  StatStrip,
} from "@/components/landing/sections";

// Public marketing landing page — no app shell, own navbar + footer.
export default function LandingPage() {
  return (
    <div className="flex min-h-svh flex-1 flex-col bg-background">
      <LandingNavbar />
      <main className="flex-1">
        <LandingHero />
        <StatStrip />
        <FeaturesSection />
        <AudienceSection />
        <SimulationSection />
        <PipelineSection />
        <TrainingBand />
        <KpiSection />
        <TestimonialsSection />
        <PricingSection />
        <CtaBand />
      </main>
      <LandingFooter />
    </div>
  );
}
