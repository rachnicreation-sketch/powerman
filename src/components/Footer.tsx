import { Link } from "react-router-dom";
import logoImg from "@/assets/logo.png";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-ink-foreground py-16 border-t border-ink-foreground/10">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="bg-white/90 p-2 rounded-sm group-hover:bg-white transition-smooth shadow-soft">
                <img 
                  src={logoImg} 
                  alt="Powerman & Sitman Congo Logo" 
                  className="h-14 w-auto object-contain group-hover:scale-105 transition-smooth"
                />
              </div>
            </Link>
            <p className="text-ink-foreground/60 max-w-md text-sm leading-relaxed">
              Société d'intérim spécialisée dans la suppléance industrielle et la maintenance pour les secteurs pétrole, gaz, BTP et métallurgie. Plus de 40 ans d'expérience à Pointe-Noire.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4 font-medium">Navigation</div>
            <ul className="space-y-2 text-sm text-ink-foreground/70">
              <li><Link to="/about" className="hover:text-primary transition-smooth">À Propos</Link></li>
              <li><Link to="/objectifs" className="hover:text-primary transition-smooth">Nos Objectifs</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-smooth">Services</Link></li>
              <li><Link to="/partenaires" className="hover:text-primary transition-smooth">Partenaires</Link></li>
              <li><Link to="/offres" className="hover:text-primary transition-smooth">Offres d'Emploi</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-smooth">Contact</Link></li>
              <li className="pt-4 mt-4 border-t border-white/5 opacity-50">
                <Link to="/admin/login" className="hover:text-primary transition-smooth text-[10px] uppercase tracking-widest flex items-center gap-2">
                  <span className="h-1 w-1 bg-current rounded-full" />
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4 font-medium">Contact</div>
            <ul className="space-y-3 text-sm text-ink-foreground/70">
              <li className="leading-relaxed">Camp IGET, Avenue Linguissi Tchicaya<br/>BP. 1264 — Pointe-Noire, Congo</li>
              <li>
                <a href="tel:+242052004985" className="hover:text-primary transition-smooth">+242 05 200 49 85</a>
              </li>
              <li>
                <a href="tel:+242056995131" className="hover:text-primary transition-smooth">+242 05 699 51 31</a>
              </li>
              <li>
                <a href="mailto:info-contact@powerman-congo.com" className="hover:text-primary transition-smooth break-all">
                  info-contact@powerman-congo.com
                </a>
              </li>
              <li>
                <a href="mailto:info-contact@sitman-congo.com" className="hover:text-primary transition-smooth break-all">
                  info-contact@sitman-congo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-ink-foreground/10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-ink-foreground/50">
          <div>© {year} Powerman &amp; Sitman Congo. Tous droits réservés.</div>
          <div>Intérim · Suppléance Industrielle · Maintenance</div>
        </div>
      </div>
    </footer>
  );
};
