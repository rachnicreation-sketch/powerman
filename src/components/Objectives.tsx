import { Link } from "react-router-dom";

const objectives = [
  {
    title: "ECOUTE",
    img: "/powerman/assets/img/ecoute1.jpg",
    points: [
      "Assurer un contact régulier avec vos équipes techniques et commerciales.",
      "Déterminer ensemble vos besoins.",
      "Définir la meilleure solution adaptée.",
    ],
    note: "Ainsi nous apporterons un soin professionnel et particulier à l’ensemble de votre développement/projet.",
  },
  {
    title: "COMPETENCE",
    img: "/powerman/assets/img/competence1.jpg",
    points: [
      "Une expérience prouvée de plus de 40 ans.",
      "Une Connaissance du tissu économique local.",
      "Une Organisation sûre, flexible et réactive.",
    ],
    note: "Nous sommes un levier de réussite à vos différents projets dans les domaines suivants: Industrie, BTP, OIL and Gas, Administration, Engineering ….",
  },
  {
    title: "PROFESSIONNALISME",
    img: "/powerman/assets/img/disponibilite1.jpg",
    points: [
      "Un service fiable et de qualité.",
      "Le respect des engagements.",
      "Une équipe expérimentée et professionnelle avec un sens de l’éthique.",
    ],
    note: "Nous proposons des solutions optimales d’exploitation, de gestion et de formation.",
  },
  {
    title: "COMPETITIVITE",
    img: "/powerman/assets/img/role2.jpg",
    points: [
      "Des équipes rigoureuses, réactives et formées.",
      "Des solutions informatiques performantes.",
      "Une Base de données actualisée (plus de 5 000 profils).",
      "Une veille règlementaire permanente."
    ],
    note: "Nous saurons apporter un service de qualité, d’assistance et de conseils adaptés à tous vos projets.",
  },
];

export const Objectives = () => {
  return (
    <section id="objectifs" className="py-24 lg:py-32 bg-ink text-ink-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 h-64 w-64 bg-primary/20 blur-[120px] rounded-full" />
      <div className="container relative">
        <div className="max-w-3xl mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">
              Nos objectifs
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] text-balance">
            Quatre piliers qui guident chacune de nos missions.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-ink-foreground/10">
          {objectives.map((o, i) => (
            <div key={o.title} className="bg-ink p-8 lg:p-12 group hover:bg-secondary transition-smooth">
              <div className="flex items-start justify-between mb-8">
                <div className="h-24 w-32 rounded-sm overflow-hidden border border-primary/30">
                  <img src={o.img} alt={o.title} className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <span className="font-display text-5xl font-bold text-ink-foreground/10 group-hover:text-primary/40 transition-smooth">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-2xl lg:text-3xl font-bold mb-6">{o.title}</h3>
              <ul className="space-y-3 mb-6">
                {o.points.map((p) => (
                  <li key={p} className="flex gap-3 text-ink-foreground/80">
                    <span className="text-primary mt-1.5 text-xs">●</span>
                    <span className="text-sm leading-relaxed">{p}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-ink-foreground/60 italic border-t border-ink-foreground/10 pt-4">
                {o.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
