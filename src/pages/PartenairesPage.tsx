import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Partners } from "@/components/Partners";

const PartenairesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-20">
        <div className="bg-ink py-20 text-ink-foreground text-center">
            <h1 className="font-display text-5xl lg:text-7xl font-bold">Nos Partenaires</h1>
        </div>
        <Partners />
      </main>
      <Footer />
    </div>
  );
};

export default PartenairesPage;
