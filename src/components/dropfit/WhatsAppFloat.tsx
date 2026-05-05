import { MessageCircle } from "lucide-react";

export const WhatsAppFloat = ({ whatsappUrl }: { whatsappUrl: string }) => {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Dropfit sur WhatsApp"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow hover:scale-110 transition-transform"
    >
      <MessageCircle className="text-primary-foreground" size={24} />
      <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping opacity-30" />
    </a>
  );
};
