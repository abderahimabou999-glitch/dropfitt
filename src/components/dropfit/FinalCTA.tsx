import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FinalCTA = ({ whatsappUrl }: { whatsappUrl: string }) => {
  return (
    <section className="relative py-24 lg:py-32 border-t border-border overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/5 to-background pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/30 rounded-full blur-[120px] opacity-40 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center"
      >
        <div className="font-mono-label text-xs text-muted-foreground mb-6">// LAUNCH YOUR BRAND</div>
        <h2 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] mb-8">
          Prêt à lancer votre <span className="text-gradient">prochain drop ?</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
          Parlez directement à notre équipe. Devis personnalisé sous 24h.
          Pas d'intermédiaire, pas de bullshit.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="xl" variant="hero">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> Discuter sur WhatsApp
            </a>
          </Button>
          <Button asChild size="xl" variant="outlineLight">
            <a href="#produits">Voir le catalogue</a>
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-8">
          Réponse en moins d'1h · Lun–Sam 9h–19h · +212 6 XX XX XX XX
        </p>
      </motion.div>
    </section>
  );
};
