import { Button } from "@/components/ui/button";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAdminData } from "@/hooks/useAdminData";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À Propos" },
  { href: "/objectifs", label: "Objectifs" },
  { href: "/services", label: "Services" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/offres", label: "Offres d'Emploi" },
  { href: "/annonces", label: "Annonces" },
];

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <img 
            src="/powerman/assets/img/powerman.png" 
            alt="Powerman Congo Logo" 
            className="h-10 sm:h-12 w-auto object-contain group-hover:scale-105 transition-smooth"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center xl:gap-8 gap-5 mx-6">
          {links.map((l) => (
             <Link key={l.href} to={l.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-smooth whitespace-nowrap">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Top Right section */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <Button asChild variant="default" size="sm" className="bg-secondary text-secondary-foreground hover:bg-ink rounded-sm whitespace-nowrap">
            <Link to="/contact">
              Nous contacter <ArrowUpRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <img 
            src="/powerman/assets/img/sitman.png" 
            alt="Sitman Congo Logo" 
            className="h-10 sm:h-12 w-auto object-contain bg-white/10 px-2 py-1 rounded-sm border border-border ml-2"
          />
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-4">
          <img 
            src="/powerman/assets/img/sitman.png" 
            alt="Sitman Congo Logo" 
            className="h-8 w-auto object-contain bg-white/10 px-1 py-1 rounded-sm border border-border"
          />
          <button onClick={() => setOpen(!open)} className="p-2 text-foreground" aria-label="Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-border bg-background">
          <div className="container py-6 flex flex-col gap-4">
            {links.map((l) => (
              <Link key={l.href} to={l.href} onClick={() => setOpen(false)} className="text-base font-medium text-foreground/80 hover:text-primary">
                {l.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="text-base font-bold text-primary">
              Nous contacter
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
