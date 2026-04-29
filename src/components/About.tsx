

const values = [
  { n: "01", t: "Engagement", d: "L’engagement est au cœur de toutes nos actions. Associés et collaborateurs le prouvent à chaque instant dans leur capacité de décider et de mettre en place des actions nécessaires avec enthousiasme et dynamisme." },
  { n: "02", t: "Flexibilité et adaptabilité", d: "C’est la capacité qui est la nôtre, dans un échange productif, à vous procurer un service sur-mesure. Performantes et à l’écoute, nos équipes s’engagent à être disponibles." },
  { n: "03", t: "Integrité", d: "L’intégrité est la motivation première à être conforme à ce que l’on est réellement; Nous portons haut ces valeurs morales et éthiques qui garantissent la sincérité et la fiabilité de nos missions." },
  { n: "04", t: "Anticipation", d: "Notre proactivité nous permet d'anticiper les situations délicates susceptibles d'être néfastes au bon déroulement des actions essentielles. Nous sommes également entrepreneurs, et nous dialoguerons donc avec vous en entrepreneur." },
];

export const About = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">
                Qui sommes-nous
              </span>
            </div>
            <h2 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] text-balance">
              Une structure fiable, taillée pour l'industrie.
            </h2>
            <div className="mt-8 relative aspect-[4/5] overflow-hidden rounded-sm shadow-elegant">
              <img
                src="/powerman/assets/img/role2.jpg"
                alt="Expertise"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink/90 to-transparent">
                <div className="text-ink-foreground font-display text-xl">« Nous gérons l'humain. »</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6 text-lg leading-relaxed text-foreground/80">
              <p>
                La société <strong className="text-foreground">POWERMAN</strong> est une société d’intérim qui fait, du travail temporaire son activité unique (cf. code du travail article 73), dans le respect des normes internationales de l’intérim. POWERMAN propose une structure fiable et adaptée à vos besoins en personnel administratif,technique et de chantier.
              </p>
              <p>
                Notre rôle est de vous libérer des contraintes journalières et de toutes les tâches qui ne font pas parties de votre corps de métier. Nous gérons intégralement les problèmes liés à la gestion du personnel.
              </p>
              <p>
                Notre expérience dans le domaine de la sous-traitance et, de l’assistance technique est acquise par une longue pratique dans le milieu industriel tant sur le plan des études que de la construction. Notre compétence en la matière a été reconnue dans le milieu pétrolier, métallurgie, génie civil, etc.
              </p>
            </div>

            <div className="relative">
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium mb-8">
                Nos valeurs
              </div>
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none" 
                style={{ backgroundImage: 'url("/powerman/assets/img/valeurs.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }} 
              />
              <div className="relative z-10 grid sm:grid-cols-2 gap-8">
                {values.map((v) => (
                  <div key={v.n} className="bg-background p-8 hover:bg-muted/50 transition-smooth group">
                    <div className="flex items-baseline gap-4 mb-4">
                      <span className="font-display text-primary font-bold text-2xl">{v.n}</span>
                      <h3 className="font-display text-xl font-semibold">{v.t}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{v.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
