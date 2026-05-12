import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import tshirt from "@/assets/tshirt.jpg";
import hoodie from "@/assets/hoodie.jpg";
import joggers from "@/assets/joggers.jpg";

const products = [
  {
    img: tshirt,
    name: "T-Shirts Oversize",
    desc: "Coupe boxy drop-shoulder, coton peigné premium, finitions soignées.",
    fabric: "100% Coton peigné",
    gsm: "220–240 GSM",
    sizes: "S → XXL",
    moq: "MOQ 50 pcs",
  },
  {
    img: hoodie,
    name: "Hoodies Oversize",
    desc: "French Terry / Brushed Fleece. Heavyweight. Cordons épais, capuche double.",
    fabric: "Coton + Polyester",
    gsm: "380–450 GSM",
    sizes: "S → XXL",
    moq: "MOQ 50 pcs",
  },
  {
    img: joggers,
    name: "Pants & Joggers",
    desc: "Coupes relax, taille élastique premium, tissu lourd structuré.",
    fabric: "Cotton Fleece",
    gsm: "320–380 GSM",
    sizes: "S → XXL",
    moq: "MOQ 50 pcs",
  },
];

export const Products = ({ whatsappUrl }: { whatsappUrl: string }) => {
  return (
    <section id="produits" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <div className="font-mono-label text-xs text-muted-foreground mb-4">// 01 — NOTRE GAMME</div>
            <h2 className="font-display font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Une gamme courte. <span className="text-gradient">Une qualité longue.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-base">
            Une sélection ultra-réduite, pensée pour les marques streetwear exigeantes.
            Chaque pièce est prête à être brandée.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <motion.a
              key={p.name}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/60 transition-all duration-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/70 backdrop-blur border border-border text-xs font-mono-label">
                  {p.gsm}
                </div>
                <div className="absolute top-4 right-4 h-10 w-10 rounded-full bg-background/70 backdrop-blur border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                  <ArrowUpRight size={16} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display font-semibold text-2xl mb-2">{p.name}</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{p.desc}</p>
                <div className="grid grid-cols-2 gap-3 text-xs border-t border-border pt-5">
                  <div>
                    <div className="text-muted-foreground mb-1">Tissu</div>
                    <div className="font-medium">{p.fabric}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Tailles</div>
                    <div className="font-medium">{p.sizes}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Grammage</div>
                    <div className="font-medium">{p.gsm}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Quantité min.</div>
                    <div className="font-medium">{p.moq}</div>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
