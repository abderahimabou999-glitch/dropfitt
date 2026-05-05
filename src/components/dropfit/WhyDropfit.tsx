import { motion } from "framer-motion";
import { Layers, Truck, Scissors, Sparkles, Wallet, ShieldCheck } from "lucide-react";

const items = [
  { icon: Layers, title: "Coton premium importé", desc: "Coton peigné turc et marocain de qualité supérieure, sélectionné main." },
  { icon: ShieldCheck, title: "Pensé pour les marques", desc: "Étiquettes neutres, packaging propre, prêt à recevoir votre identité." },
  { icon: Wallet, title: "Tarifs gros dégressifs", desc: "Plus vous commandez, plus vos marges grandissent." },
  { icon: Truck, title: "Livraison rapide Maroc", desc: "Stock local. Production sur place. Délais courts et maîtrisés." },
  { icon: Scissors, title: "Coupes streetwear", desc: "Oversize, drop shoulder, boxy fit — la silhouette du moment." },
  { icon: Sparkles, title: "Prêt à customiser", desc: "Compatible DTG, sérigraphie, broderie, embossing & étiquettes." },
];

export const WhyDropfit = () => {
  return (
    <section className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-16 max-w-3xl">
          <div className="font-mono-label text-xs text-muted-foreground mb-4">// 02 — POURQUOI DROPFIT</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
            Le partenaire textile <span className="text-gradient">des marques sérieuses.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-background p-8 lg:p-10 hover:bg-card transition-colors group"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-all">
                <it.icon size={20} className="text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">{it.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
