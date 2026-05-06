import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import fabric from "@/assets/fabric.jpg";

const specs = [
  "Coton peigné 100% — origine premium",
  "Grammages 180 / 220 / 240 / 380 / 450 GSM",
  "Coupes oversize, drop shoulder, boxy fit",
  "Coutures double-needle renforcées",
  "Préshrunk · Garment dyed disponible",
  "Étiquettes neutres ou personnalisables",
];

export const Quality = ({ whatsappUrl }: { whatsappUrl: string }) => {
  return (
    <section id="qualite" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative aspect-square rounded-2xl overflow-hidden border border-border shadow-elegant order-2 lg:order-1"
        >
          <img src={fabric} alt="Macro tissu coton premium" loading="lazy" width={1280} height={1280} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-background/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <div className="font-mono-label text-[10px] text-muted-foreground">// FABRIC DETAIL</div>
              <div className="font-display text-xl font-semibold text-foreground">Coton peigné 240 GSM</div>
            </div>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <div className="font-mono-label text-xs text-muted-foreground mb-4">// 03 — TISSU & GRAMMAGE</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-6">
            Un tissu qui se sent.<br />
            Un drop qui <span className="text-gradient">se voit.</span>
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed max-w-lg">
            Chaque pièce Dropfit est conçue pour résister, durer et porter le poids de votre marque.
            Pas de compromis sur les matières, pas de raccourcis sur les finitions.
          </p>
          <ul className="space-y-3 mb-8">
            {specs.map((s) => (
              <li key={s} className="flex items-start gap-3 text-sm">
                <span className="mt-1 h-5 w-5 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center shrink-0">
                  <Check size={12} className="text-primary" />
                </span>
                <span className="text-foreground/90">{s}</span>
              </li>
            ))}
          </ul>
          <Button asChild variant="hero" size="lg">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Nous contacter sur WhatsApp</a>
          </Button>
        </div>
      </div>
    </section>
  );
};
