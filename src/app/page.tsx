import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { OfferSection } from "@/components/sections/offer-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { ResultsSection } from "@/components/sections/results-section";
import { SelectedWorkSection } from "@/components/sections/selected-work-section";
import { SocialProofSection } from "@/components/sections/social-proof-section";
import { SolutionSection } from "@/components/sections/solution-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <ResultsSection />
        <SelectedWorkSection />
        <SocialProofSection />
        <OfferSection />
      </main>
      <SiteFooter />
    </>
  );
}
