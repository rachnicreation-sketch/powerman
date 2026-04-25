import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Objectives } from "@/components/Objectives";
import { Services } from "@/components/Services";
import { Partners } from "@/components/Partners";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Objectives />
        <Services />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
