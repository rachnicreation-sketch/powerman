import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { About } from "@/components/About";
import { Objectives } from "@/components/Objectives";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-20">
        <About />
        <Objectives />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
