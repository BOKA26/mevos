import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "2250747882243";
  const getWhatsAppUrl = () => {
    const baseMessage = "Bonjour, je souhaite plus d'informations";
    const pageTitle = typeof document !== "undefined" ? document.title : "";
    const message = pageTitle 
      ? `${baseMessage} à propos de ${pageTitle}`
      : baseMessage;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
      aria-label="Écrire sur WhatsApp – 07 47 88 22 43"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card text-foreground px-3 py-1.5 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Contactez-nous sur WhatsApp
      </span>
    </a>
  );
};

export default WhatsAppButton;
