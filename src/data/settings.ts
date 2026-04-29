export interface SiteSettings {
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
}

export const initialSettings: SiteSettings = {
  heroTitle: "BIENVENUE CHEZ POWERMAN & SITMAN",
  heroDescription: "Société d’intérim spécialisée dans le travail temporaire, respectant les normes internationales.",
  heroImage: "/powerman/assets/img/slide/slide-1.jpg",
  slides: [
    {
      title: "BIENVENUE CHEZ POWERMAN & SITMAN",
      description: "Société d’intérim spécialisée dans le travail temporaire, respectant les normes internationales.",
      image: "/powerman/assets/img/slide/slide-1.jpg"
    },
    {
      title: "PETROLE ET GAZ",
      description: "Le pétrole et le gaz naturel sont des industries qui jouent encore un rôle prépondérant dans l'énergie et nous sommes capables d'assurer le suivi de ce développement, tout en nous projetant sur les énergies renouvelables.",
      image: "/powerman/assets/img/slide/slide-2.jpg"
    },
    {
      title: "FORMATION",
      description: "À la demande de nos clients, nous sommes en mesure de proposer des formations adaptées à vos besoins.",
      image: "/powerman/assets/img/slide/slide-4.jpg"
    }
  ]
};
