import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Objectives } from "@/components/Objectives";

const ObjectifsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-20">
        <Objectives />
      </main>
      <Footer />
    </div>
  );
};

export default ObjectifsPage;
