import {
  Navbar,
  Hero,
  PlatformStats,
  InvestmentOpportunities,
  HowItWorks,
  ImpactSection,
  Footer,
} from "@/components/Sections";
import Chat from "@/components/Chat";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <PlatformStats />
      <InvestmentOpportunities />
      <HowItWorks />
      <ImpactSection />
      <Footer />
      <Chat />
    </>
  );
}