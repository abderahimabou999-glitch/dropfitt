import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero.jpg";

export const Hero = ({ whatsappUrl }: { whatsappUrl: string }) => {
  return (
    <section className="relative min-h-screen pt-24 pb-16 overflow-hidden grain">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,hsl(263_85%_60%/0.12),transparent_50%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center min-h-[calc(100vh-6rem)]">
        <div className="lg:col-span-7 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono-label text-xs text-muted-foreground mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-primary" />
            FOURNISSEUR B2B — MAROC
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95]"
          >
            From Blank<br />
            To <span className="text-gradient">Brand.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            Dropfit fournit en gros les t-shirts oversize, hoodies et joggers que les
            marques marocaines utilisent pour construire leur identité. Tissus lourds.
            Coupes streetwear. MOQ accessible.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row gap-3"
          >
            <Button asChild size="xl" variant="hero">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-1" /> Commander sur WhatsApp
              </a>
            </Button>
            <Button asChild size="xl" variant="outlineLight">
              <a href="#produits">
                Voir le catalogue <ArrowRight />
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-14 grid grid-cols-3 gap-6 max-w-lg border-t border-border pt-8"
          >
            {[
              { v: "+200", l: "Marques équipées" },
              { v: "240+", l: "GSM Heavyweight" },
              { v: "24h", l: "Devis express" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl font-bold">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-elegant border border-border">
            <img src={hero} alt="Modèle portant un t-shirt oversize blank Dropfit" className="w-full h-full object-cover" width={1536} height={1536} />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div>
                <div className="font-mono-label text-[10px] text-muted-foreground">// HEAVYWEIGHT</div>
                <div className="font-display font-semibold text-lg">240 GSM · Oversize</div>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary/20 backdrop-blur border border-primary/40 flex items-center justify-center">
                <ArrowRight size={16} className="text-primary-foreground" />
              </div>
            </div>
          </div>
          <div className="absolute -inset-4 bg-primary/10 blur-3xl -z-10 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};
