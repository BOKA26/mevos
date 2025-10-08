import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "33747882243"; // Format international: +33 7 47 88 22 43
  const message = "Bonjour, je souhaite plus d'informations.";
  const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group animate-whatsapp-glow animate-whatsapp-bounce"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card text-foreground px-3 py-1.5 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Contactez-nous sur WhatsApp
      </span>
    </a>
  );
};

export default WhatsAppButton;
