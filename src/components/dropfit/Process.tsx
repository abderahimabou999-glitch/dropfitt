import { motion } from "framer-motion";
import { MessageCircle, FileText, Factory, Truck } from "lucide-react";

const steps = [
  { icon: MessageCircle, t: "Contact WhatsApp", d: "Envoyez votre besoin : produits, quantités, customisation." },
  { icon: FileText, t: "Devis & échantillon", d: "Réponse sous 24h. Échantillon physique disponible." },
  { icon: Factory, t: "Production", d: "Délais 7 à 21 jours selon volume et personnalisation." },
  { icon: Truck, t: "Livraison", d: "Maroc, Afrique, Europe. Suivi de bout en bout." },
];

export const Process = () => {
  return (
    <section id="process" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-16 max-w-3xl">
          <div className="font-mono-label text-xs text-muted-foreground mb-4">// 05 — COMMANDER EN GROS</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
            4 étapes. <span className="text-gradient">Zéro friction.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-8 rounded-2xl border border-border bg-card/40 hover:bg-card hover:border-primary/40 transition-all group"
            >
              <div className="font-mono-label text-xs text-muted-foreground mb-6">0{i + 1}</div>
              <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <s.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{s.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
