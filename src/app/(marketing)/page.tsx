import { SiteHeader } from "@/components/marketing/site-header";
import { Hero } from "@/components/marketing/hero";
import { ManifestoMarquee } from "@/components/marketing/marquee";
import { CurriculumWeave } from "@/components/marketing/curriculum-weave";
import { LessonPreview } from "@/components/marketing/lesson-preview";
import { MarketplaceStrip } from "@/components/marketing/marketplace-strip";
import { PricingTeaser } from "@/components/marketing/pricing-teaser";
import { SiteFooter } from "@/components/marketing/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ManifestoMarquee />
        <CurriculumWeave />
        <LessonPreview />
        <MarketplaceStrip />
        <PricingTeaser />
      </main>
      <SiteFooter />
    </>
  );
}
