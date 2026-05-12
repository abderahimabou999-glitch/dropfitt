import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Starter",
    qty: "50 – 199",
    perks: ["Tarif gros standard", "Couleurs au catalogue", "Étiquettes neutres", "Délai 10–14 jours"],
    featured: false,
  },
  {
    name: "Brand",
    qty: "200 – 999",
    perks: ["Tarif dégressif", "Personnalisation possible", "Étiquettes tissées", "Délai prioritaire"],
    featured: true,
  },
  {
    name: "Scale",
    qty: "1000+",
    perks: ["Prix usine", "Custom complet", "Packaging marque", "Production prioritaire"],
    featured: false,
  },
];

export const Pricing = ({ whatsappUrl }: { whatsappUrl: string }) => {
  return (
    <section id="tarifs" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-16 max-w-3xl">
          <div className="font-mono-label text-xs text-muted-foreground mb-4">// 06 — TARIFS GROS</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
            Plus vous commandez,<br />
            plus le prix <span className="text-gradient">descend.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 pt-4">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative p-8 lg:p-10 rounded-2xl border transition-all ${
                t.featured
                  ? "bg-gradient-to-br from-primary/15 to-card border-primary/50 shadow-glow"
                  : "bg-card border-border hover:border-primary/30"
              }`}
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-medium flex items-center gap-1">
                  <Star size={12} fill="currentColor" /> Populaire
                </div>
              )}
              <div className="font-mono-label text-xs text-muted-foreground mb-2">PALIER</div>
              <h3 className="font-display font-bold text-3xl mb-1">{t.name}</h3>
              <div className="text-muted-foreground mb-6">{t.qty} pièces</div>
              <div className="border-t border-border pt-6 mb-8 space-y-3">
                {t.perks.map((p) => (
                  <div key={p} className="flex items-start gap-3 text-sm">
                    <Check size={16} className="text-primary mt-0.5 shrink-0" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
              <Button asChild variant={t.featured ? "hero" : "outlineLight"} className="w-full">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Recevoir le pricing</a>
              </Button>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-10">
          Prix sur devis personnalisé · Réponse sous 24h
        </p>
      </div>
    </section>
  );
};
