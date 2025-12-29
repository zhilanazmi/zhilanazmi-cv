import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { SummarySection } from "@/components/home/SummarySection";
import { SkillsPreview } from "@/components/home/SkillsPreview";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { ContactCTA } from "@/components/home/ContactCTA";
import { cvData } from "@/data/cv-data";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>{cvData.name} - {cvData.title}</title>
        <meta name="description" content={cvData.summary.slice(0, 160)} />
        <meta property="og:title" content={`${cvData.name} - Portfolio`} />
        <meta property="og:description" content={cvData.summary.slice(0, 160)} />
        <meta property="og:type" content="website" />
        <meta name="keywords" content={cvData.keywords.join(", ")} />
        <link rel="canonical" href={cvData.website} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <SummarySection />
          <SkillsPreview />
          <ExperiencePreview />
          <ContactCTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
