import { toast } from "sonner";

const NUMERO = "2250747882243";

/** Ouvre WhatsApp avec le message déjà écrit. À appeler directement depuis un clic. */
export const ouvrirWhatsApp = (lignes: (string | null | undefined | false)[]) => {
  const texte = encodeURIComponent(lignes.filter(Boolean).join("\n"));
  window.open(`https://wa.me/${NUMERO}?text=${texte}`, "_blank", "noopener,noreferrer");
};

/** Quand le site n'a pas pu enregistrer un message : proposer de l'envoyer par WhatsApp, sans rien réécrire. */
export const proposerWhatsApp = (lignes: (string | null | undefined | false)[]) =>
  toast.error("Votre message n'est pas parti.", {
    description: "Envoyez-le par WhatsApp : il est déjà écrit.",
    duration: 30000,
    action: { label: "Ouvrir WhatsApp", onClick: () => ouvrirWhatsApp(lignes) },
  });
