import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { proposerWhatsApp } from "@/lib/whatsapp";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const contactSchema = z.object({
  nom: z.string().trim().min(1, "Le nom est requis").max(100, "Le nom ne peut pas dépasser 100 caractères"),
  email: z.string().trim().email("Email invalide").max(255, "L'email ne peut pas dépasser 255 caractères"),
  telephone: z.string().trim().min(1, "Le téléphone est requis").max(20, "Le téléphone ne peut pas dépasser 20 caractères"),
  sujet: z.string().trim().min(1, "Le sujet est requis").max(200, "Le sujet ne peut pas dépasser 200 caractères"),
  message: z.string().trim().min(1, "Le message est requis").max(2000, "Le message ne peut pas dépasser 2000 caractères"),
});

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate form data
      const validatedData = contactSchema.parse(formData);

      // Insert into Supabase
      const { error } = await supabase
        .from('contact_messages')
        .insert([{
          nom: validatedData.nom,
          email: validatedData.email,
          telephone: validatedData.telephone,
          sujet: validatedData.sujet,
          message: validatedData.message,
        }]);

      if (error) throw error;

      toast.success("Votre message a été envoyé avec succès. Nous vous répondrons bientôt !");
      setFormData({ nom: "", email: "", telephone: "", sujet: "", message: "" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      } else {
        console.error('Error submitting contact form:', error);
        proposerWhatsApp([`Bonjour, je suis ${formData.nom}.`, formData.sujet && `Sujet : ${formData.sujet}`, formData.message, formData.telephone && `Téléphone : ${formData.telephone}`, formData.email && `E-mail : ${formData.email}`]);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 drop-shadow-md">Contactez-nous</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Nous sommes à votre écoute. N'hésitez pas à nous contacter pour toute question ou demande
          </p>
        </div>
      </section>

      {/* Coordonnées et formulaire */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Coordonnées */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Phone className="h-5 w-5 text-primary" />
                    Téléphone
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <a
                    href="tel:0747882243"
                    className="block text-foreground hover:text-primary transition-colors font-medium"
                  >
                    07 47 88 22 43
                  </a>
                  <a
                    href="tel:0141634993"
                    className="block text-foreground hover:text-primary transition-colors font-medium"
                  >
                    01 41 63 49 93
                  </a>
                  <a
                    href="https://api.whatsapp.com/send?phone=2250747882243&text=Bonjour%2C%20je%20souhaite%20plus%20d%27informations."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#25D366] hover:underline text-sm mt-2"
                    aria-label="Écrire sur WhatsApp – 07 47 88 22 43"
                  >
                    WhatsApp disponible
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" />
                    Email
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a
                    href="mailto:mevosmission@gmail.com"
                    className="text-foreground hover:text-primary transition-colors font-medium break-all"
                  >
                    mevosmission@gmail.com
                  </a>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Adresse
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground font-medium mb-3">
                    Côte d'Ivoire
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline text-sm"
                  >
                    Ouvrir dans Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>

              <Card className="shadow-lg bg-muted/50">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Horaires des Cultes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Dimanche</span>
                    <span className="text-muted-foreground">10h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Mercredi</span>
                    <span className="text-muted-foreground">18h30</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Vendredi</span>
                    <span className="text-muted-foreground">19h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Samedi</span>
                    <span className="text-muted-foreground">15h00</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Formulaire */}
            <div className="lg:col-span-2">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">Envoyez-nous un message</CardTitle>
                  <CardDescription className="text-base">
                    Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="nom">Nom complet *</Label>
                        <Input
                          id="nom"
                          name="nom"
                          value={formData.nom}
                          onChange={handleChange}
                          required
                          placeholder="Votre nom"
                          className="mt-1.5"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="votre@email.com"
                          className="mt-1.5"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="telephone">Téléphone / WhatsApp *</Label>
                        <Input
                          id="telephone"
                          name="telephone"
                          type="tel"
                          value={formData.telephone}
                          onChange={handleChange}
                          required
                          placeholder="07 47 88 22 43"
                          className="mt-1.5"
                        />
                      </div>

                      <div>
                        <Label htmlFor="sujet">Sujet *</Label>
                        <Input
                          id="sujet"
                          name="sujet"
                          value={formData.sujet}
                          onChange={handleChange}
                          required
                          placeholder="Objet de votre message"
                          className="mt-1.5"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Votre message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Écrivez votre message ici..."
                        rows={6}
                        className="mt-1.5"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full md:w-auto" disabled={isSubmitting}>
                      <Send className="mr-2 h-5 w-5" />
                      {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
                    </Button>

                    <p className="text-xs text-muted-foreground mt-4">
                      * Champs obligatoires. Vos informations sont traitées de manière confidentielle.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Rejoindre un culte */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-gradient-to-br from-accent to-accent/80 text-accent-foreground border-0 shadow-xl">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="mb-6 drop-shadow-md">Rejoindre un Culte</h2>
              <p className="text-lg mb-6 leading-relaxed">
                Vous êtes les bienvenus à nos cultes ! Venez tel que vous êtes, Dieu vous attend avec amour.
              </p>
              <div className="bg-accent-foreground/10 rounded-lg p-6 mb-6">
                <h3 className="font-bold text-xl mb-3">Prochains rendez-vous</h3>
                <div className="space-y-2 text-left max-w-md mx-auto">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Dimanche</span>
                    <span>10h00 - Culte principal</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Mercredi</span>
                    <span>18h30 - Étude biblique</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Vendredi</span>
                    <span>19h00 - Nuit de prière</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-12 px-8 bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-lg font-semibold transition-all shadow-md"
                >
                  <MapPin className="h-5 w-5" />
                  Obtenir l'itinéraire
                </a>
                <a
                  href="tel:0747882243"
                  className="inline-flex items-center justify-center gap-2 h-12 px-8 bg-transparent border-2 border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent rounded-lg font-semibold transition-all"
                >
                  <Phone className="h-5 w-5" />
                  Nous appeler
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Contact;
