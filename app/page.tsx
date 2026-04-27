import { AnnouncementBar } from "./components/home/AnnouncementBar";
import { CompanionsSection } from "./components/home/CompanionsSection";
import { EcosystemSection } from "./components/home/EcosystemSection";
import { EngageSection } from "./components/home/EngageSection";
import { HeroSection } from "./components/home/HeroSection";
import { JourneyFooterSection } from "./components/home/JourneyFooterSection";
import { MainHeader } from "./components/home/MainHeader";
import { MosaicSection } from "./components/home/MosaicSection";
import { OfflineSection } from "./components/home/OfflineSection";
import { PlacementsSection } from "./components/home/PlacementsSection";
import { SmartSection } from "./components/home/SmartSection";
import { StatsSection } from "./components/home/StatsSection";
import { SupportSection } from "./components/home/SupportSection";
import { TestimonialsSection } from "./components/home/TestimonialsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f5f7fb] to-[#eef1f7] text-[#1e2a44]">
      <AnnouncementBar />
      <MainHeader />

      <main>
        <HeroSection />
        <StatsSection />
        <PlacementsSection />
        <MosaicSection />
        <EcosystemSection />
        <OfflineSection />
        <SmartSection />
        <CompanionsSection />
        <EngageSection />
        <TestimonialsSection />
        <SupportSection />
        <JourneyFooterSection />
      </main>
    </div>
  );
}
