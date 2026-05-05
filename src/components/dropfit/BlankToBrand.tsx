import { motion } from "framer-motion";

const steps = [
  { n: "01", t: "Choisissez vos blanks", d: "Oversize tees, hoodies, joggers — sélectionnés pour le streetwear." },
  { n: "02", t: "Personnalisez", d: "Print, broderie, étiquettes tissées, packaging à votre image." },
  { n: "03", t: "Lancez votre drop", d: "Vendez sous votre marque. Construisez votre univers." },
];

export const BlankToBrand = () => {
  return (
    <section className="relative py-24 lg:py-32 border-t border-border overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial opacity-60 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="font-mono-label text-xs text-muted-foreground mb-4">// 04 — VOTRE MARQUE, NOTRE BLANK</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl leading-[0.95]">
            On fournit la base.<br />
            Vous construisez <span className="text-gradient">la marque.</span>
          </h2>
          <p className="text-muted-foreground mt-6 text-lg">
            Dropfit est l'allié silencieux des marques qui montent. Le produit est à vous,
            l'identité est à vous, la réussite est à vous.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-background p-8 lg:p-12 relative group hover:bg-card transition-colors"
            >
              <div className="font-display text-7xl font-bold text-gradient opacity-80 mb-6">{s.n}</div>
              <h3 className="font-display font-semibold text-2xl mb-3">{s.t}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
