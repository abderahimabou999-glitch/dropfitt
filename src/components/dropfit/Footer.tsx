import { Instagram, MessageCircle, MapPin, Mail } from "lucide-react";

export const Footer = ({ whatsappUrl }: { whatsappUrl: string }) => {
  return (
    <footer className="border-t border-border py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="font-display font-bold text-2xl mb-3">
            DROP<span className="text-gradient">FIT</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm mb-6">
            Fournisseur B2B de blank apparel premium au Maroc. From Blank To Brand.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={14} /> Casablanca · Maroc
          </div>
        </div>

        <div>
          <div className="font-mono-label text-xs text-muted-foreground mb-4">NAVIGATION</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#produits" className="hover:text-primary transition-colors">Produits</a></li>
            <li><a href="#qualite" className="hover:text-primary transition-colors">Qualité</a></li>
            <li><a href="#tarifs" className="hover:text-primary transition-colors">Tarifs</a></li>
            <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
          </ul>
        </div>

        <div>
          <div className="font-mono-label text-xs text-muted-foreground mb-4">CONTACT</div>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <MessageCircle size={14} /> +212 6 XX XX XX XX
              </a>
            </li>
            <li>
              <a href="https://instagram.com/dropfit.ma" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Instagram size={14} /> @dropfit.ma
              </a>
            </li>
            <li>
              <a href="mailto:hello@dropfit.ma" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail size={14} /> hello@dropfit.ma
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-12 pt-6 border-t border-border flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
        <div>© 2026 Dropfit. Tous droits réservés.</div>
        <div>Made in Morocco · From Blank To Brand.</div>
      </div>
    </footer>
  );
};
