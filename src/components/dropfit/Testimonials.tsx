import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Yassine B.",
    brand: "@noirstudio.ma",
    quote: "Le grammage 240 a changé la perception de notre marque. Nos clients sentent la qualité dès qu'ils touchent le t-shirt.",
  },
  {
    name: "Salma E.",
    brand: "@atelier.casa",
    quote: "Délais respectés, communication WhatsApp ultra rapide. On commande nos drops chez Dropfit depuis 8 mois.",
  },
  {
    name: "Mehdi T.",
    brand: "@rabat.club",
    quote: "Les coupes oversize sont parfaites. C'est exactement ce que les vraies marques streetwear utilisent.",
  },
];

export const Testimonials = () => {
  return (
    <section className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-16 max-w-3xl">
          <div className="font-mono-label text-xs text-muted-foreground mb-4">// 07 — ILS NOUS FONT CONFIANCE</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
            Des marques qui <span className="text-gradient">drop sérieux.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-8 rounded-2xl border border-border bg-card hover:border-primary/40 transition-all"
            >
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={14} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-8 text-[15px]">
                « {r.quote} »
              </p>
              <div className="flex items-center gap-3 border-t border-border pt-5">
                <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center font-semibold text-sm">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-medium text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.brand}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
