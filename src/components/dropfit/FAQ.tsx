import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Quel est le MOQ minimum ?", a: "Notre MOQ démarre à 50 pièces par modèle et par couleur. Pour les commandes personnalisées (étiquettes tissées, packaging), le MOQ peut varier selon la finition." },
  { q: "Livrez-vous partout au Maroc ?", a: "Oui, nous livrons dans toutes les villes du Maroc. Nous expédions également en Afrique du Nord et en Europe avec suivi complet." },
  { q: "Puis-je personnaliser les produits ?", a: "Absolument. DTG, sérigraphie, broderie, embossing, étiquettes tissées, packaging marqué — tout est possible selon votre quantité." },
  { q: "Quels tissus utilisez-vous ?", a: "Coton peigné 100% (turc et marocain premium), French Terry et Brushed Fleece pour les hoodies, grammages de 180 à 450 GSM selon le produit." },
  { q: "Comment passer commande ?", a: "Le plus simple : WhatsApp. Envoyez votre demande, recevez un devis sous 24h, validez, on lance la production." },
  { q: "Quels sont vos délais de production ?", a: "Entre 7 et 21 jours selon le volume et le niveau de personnalisation. Production prioritaire disponible sur le palier Scale." },
];

export const FAQ = () => {
  return (
    <section id="faq" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <div className="mb-12 text-center">
          <div className="font-mono-label text-xs text-muted-foreground mb-4">// 08 — QUESTIONS FRÉQUENTES</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
            Tout ce que vous <span className="text-gradient">devez savoir.</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/40 transition-colors"
            >
              <AccordionTrigger className="text-left font-display font-semibold text-base lg:text-lg hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
