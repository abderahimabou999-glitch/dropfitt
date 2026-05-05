import { Navbar } from "@/components/dropfit/Navbar";
import { Hero } from "@/components/dropfit/Hero";
import { Products } from "@/components/dropfit/Products";
import { WhyDropfit } from "@/components/dropfit/WhyDropfit";
import { Quality } from "@/components/dropfit/Quality";
import { BlankToBrand } from "@/components/dropfit/BlankToBrand";
import { Process } from "@/components/dropfit/Process";
import { Pricing } from "@/components/dropfit/Pricing";
import { Testimonials } from "@/components/dropfit/Testimonials";
import { FAQ } from "@/components/dropfit/FAQ";
import { FinalCTA } from "@/components/dropfit/FinalCTA";
import { Footer } from "@/components/dropfit/Footer";
import { WhatsAppFloat } from "@/components/dropfit/WhatsAppFloat";
import { useEffect } from "react";

const WHATSAPP_URL = "https://wa.me/212600000000?text=Bonjour%20Dropfit%2C%20je%20souhaite%20recevoir%20un%20devis%20pour%20une%20commande%20en%20gros.";

const Index = () => {
  useEffect(() => {
    document.title = "Dropfit — Fournisseur B2B Blank Apparel Premium · Maroc";
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Dropfit fournit en gros aux marques marocaines des t-shirts oversize, hoodies et joggers blank premium. From Blank To Brand."
    );
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar whatsappUrl={WHATSAPP_URL} />
      <Hero whatsappUrl={WHATSAPP_URL} />
      <Products whatsappUrl={WHATSAPP_URL} />
      <WhyDropfit />
      <Quality whatsappUrl={WHATSAPP_URL} />
      <BlankToBrand />
      <Process />
      <Pricing whatsappUrl={WHATSAPP_URL} />
      <Testimonials />
      <FAQ />
      <FinalCTA whatsappUrl={WHATSAPP_URL} />
      <Footer whatsappUrl={WHATSAPP_URL} />
      <WhatsAppFloat whatsappUrl={WHATSAPP_URL} />
    </main>
  );
};

export default Index;
