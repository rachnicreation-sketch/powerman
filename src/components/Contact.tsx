import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export const Contact = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Message envoyé", description: "Votre message a été envoyé. Merci !" });
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">Contact</span>
            </div>
            <h2 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] text-balance mb-8">
              Parlons de votre prochain projet.
            </h2>
            <p className="text-muted-foreground text-lg mb-12">
              Une question, un besoin spécifique en personnel ? Notre équipe de Pointe-Noire est à votre écoute.
            </p>

            <div className="space-y-6">
              {[
                { icon: MapPin, title: "Situation géographique", lines: ["Camp IGET, Avenue Linguissi Tchicaya", "BP. 1264, Pointe-Noire — Congo"] },
                { icon: Mail, title: "Email", lines: ["info-contact@powerman-congo.com", "info-contact@sitman-congo.com"] },
                { icon: Phone, title: "Téléphone", lines: ["+242 05 200 49 85", "+242 05 699 51 31"] },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 h-12 w-12 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{item.title}</div>
                      {item.lines.map((l) => (
                        <div key={l} className="text-foreground font-medium">{l}</div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={onSubmit} className="bg-ink text-ink-foreground p-8 lg:p-12 rounded-sm shadow-elegant">
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="text-xs uppercase tracking-wider text-ink-foreground/60 mb-2 block">Nom</label>
                  <Input required name="name" className="bg-transparent border-ink-foreground/20 text-ink-foreground rounded-sm h-12 focus-visible:ring-primary" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-ink-foreground/60 mb-2 block">Email</label>
                  <Input required type="email" name="email" className="bg-transparent border-ink-foreground/20 text-ink-foreground rounded-sm h-12 focus-visible:ring-primary" />
                </div>
              </div>
              <div className="mb-5">
                <label className="text-xs uppercase tracking-wider text-ink-foreground/60 mb-2 block">Sujet</label>
                <Input required name="subject" className="bg-transparent border-ink-foreground/20 text-ink-foreground rounded-sm h-12 focus-visible:ring-primary" />
              </div>
              <div className="mb-8">
                <label className="text-xs uppercase tracking-wider text-ink-foreground/60 mb-2 block">Message</label>
                <Textarea required name="message" rows={6} className="bg-transparent border-ink-foreground/20 text-ink-foreground rounded-sm focus-visible:ring-primary resize-none" />
              </div>
              <Button type="submit" disabled={loading} size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-14 text-base shadow-orange">
                {loading ? "Envoi…" : (<>Envoyer le message <Send className="ml-2 h-4 w-4" /></>)}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
