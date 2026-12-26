import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Church, BookOpen, Heart, Users, Megaphone, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { ouvrirWhatsApp } from "@/lib/whatsapp";
import prayerImage from "@/assets/prayer-community.jpg";
import VisiteMissionForm from "@/components/VisiteMissionForm";

const Services = () => {
  const [formData, setFormData] = useState({
    nom: "",
    contact: "",
    email: "",
    sujet: "",
    message: "",
  });

  const [visiteDialogOpen, setVisiteDialogOpen] = useState(false);
  const [missionDialogOpen, setMissionDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // La demande part par WhatsApp : la personne relit son message et l'envoie elle-même.
    ouvrirWhatsApp([
      `Bonjour, je suis ${formData.nom}. J'ai une demande de prière.`,
      formData.sujet && `Sujet : ${formData.sujet}`,
      formData.message,
      formData.contact && `Contact : ${formData.contact}`,
      formData.email && `E-mail : ${formData.email}`,
    ]);
    toast.success("Votre demande est prête dans WhatsApp. Appuyez sur Envoyer pour nous la transmettre.");
    setFormData({ nom: "", contact: "", email: "", sujet: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent to-accent/80 text-accent-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 drop-shadow-md">Nos Services</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Découvrez les différentes façons de vous engager et de grandir dans votre foi avec nous
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Culte dominical */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-primary">
              <CardHeader>
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Church className="h-7 w-7 text-primary" />
                </div>
                <CardTitle>Culte Dominical & Études Bibliques</CardTitle>
                <CardDescription>
                  Rejoignez-nous chaque dimanche pour adorer Dieu ensemble
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nos cultes dominicaux sont des moments de louange, d'adoration et d'enseignement de la Parole de Dieu. Nous nous réunissons également en semaine pour des études bibliques approfondies qui fortifient notre foi.
                </p>
                <div className="bg-muted/50 p-3 rounded-lg text-sm">
                  <p className="font-semibold text-foreground mb-1">Horaires :</p>
                  <p className="text-muted-foreground">Dimanche - 10h00 (Culte)</p>
                  <p className="text-muted-foreground">Mercredi - 18h30 (Étude biblique)</p>
                </div>
              </CardContent>
            </Card>

            {/* Prières et délivrance */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-accent">
              <CardHeader>
                <div className="h-14 w-14 bg-accent/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Heart className="h-7 w-7 text-accent" />
                </div>
                <CardTitle>Prières et Délivrance</CardTitle>
                <CardDescription>
                  Recevez la délivrance et la restauration en Christ
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nous organisons des sessions de prières spéciales pour ceux qui ont besoin de délivrance spirituelle, de guérison ou d'intercession. Dieu opère avec puissance pour restaurer et libérer.
                </p>
                <div className="bg-muted/50 p-3 rounded-lg text-sm">
                  <p className="font-semibold text-foreground mb-1">Horaires :</p>
                  <p className="text-muted-foreground">Vendredi - 19h00 (Nuit de prière)</p>
                  <p className="text-muted-foreground">Sur rendez-vous (Prière personnelle)</p>
                </div>
              </CardContent>
            </Card>

            {/* Visites et soutien */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-secondary">
              <CardHeader>
                <div className="h-14 w-14 bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <BookOpen className="h-7 w-7 text-secondary" />
                </div>
                <CardTitle>Visites et Soutien Social</CardTitle>
                <CardDescription>
                  Une aide concrète pour ceux dans le besoin
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Notre équipe rend visite aux malades, aux personnes âgées et aux familles en difficulté. Nous offrons un soutien spirituel, émotionnel et matériel selon les besoins.
                </p>
                <Button variant="outline" className="w-full" onClick={() => setVisiteDialogOpen(true)}>
                  Demander une visite
                </Button>
              </CardContent>
            </Card>

            {/* Jeunesse */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-primary">
              <CardHeader>
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <CardTitle>Jeunesse et Familles</CardTitle>
                <CardDescription>
                  Des activités adaptées à chaque génération
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nous proposons des programmes spéciaux pour les jeunes, les enfants et les familles. Des moments de partage, de jeux, d'enseignement et de croissance spirituelle adaptés à chaque âge.
                </p>
                <div className="bg-muted/50 p-3 rounded-lg text-sm">
                  <p className="font-semibold text-foreground mb-1">Horaires :</p>
                  <p className="text-muted-foreground">Samedi - 15h00 (Jeunesse)</p>
                  <p className="text-muted-foreground">Dimanche - 9h00 (École du dimanche)</p>
                </div>
              </CardContent>
            </Card>

            {/* Évangélisation */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-accent">
              <CardHeader>
                <div className="h-14 w-14 bg-accent/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Megaphone className="h-7 w-7 text-accent" />
                </div>
                <CardTitle>Évangélisation et Missions Locales</CardTitle>
                <CardDescription>
                  Partager la Bonne Nouvelle dans notre communauté
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nous organisons régulièrement des campagnes d'évangélisation dans les quartiers, les écoles et les lieux publics pour annoncer Jésus-Christ. Rejoignez-nous pour être des témoins actifs !
                </p>
                <Button variant="outline" className="w-full" onClick={() => setMissionDialogOpen(true)}>
                  Participer aux missions
                </Button>
              </CardContent>
            </Card>

            {/* Planning */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-secondary">
              <CardHeader>
                <div className="h-14 w-14 bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <Clock className="h-7 w-7 text-secondary" />
                </div>
                <CardTitle>Planning Hebdomadaire</CardTitle>
                <CardDescription>
                  Retrouvez tous nos rendez-vous de la semaine
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-start border-b border-border pb-2">
                    <span className="font-semibold text-foreground">Dimanche</span>
                    <div className="text-right text-muted-foreground">
                      <p>9h00 - École du dimanche</p>
                      <p>10h00 - Culte principal</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-start border-b border-border pb-2">
                    <span className="font-semibold text-foreground">Mercredi</span>
                    <p className="text-muted-foreground">18h30 - Étude biblique</p>
                  </div>
                  <div className="flex justify-between items-start border-b border-border pb-2">
                    <span className="font-semibold text-foreground">Vendredi</span>
                    <p className="text-muted-foreground">19h00 - Nuit de prière</p>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-foreground">Samedi</span>
                    <p className="text-muted-foreground">15h00 - Rencontre jeunesse</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Formulaire de prière */}
      <section id="priere" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <img
                src={prayerImage}
                alt="Communauté en prière"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>

            {/* Formulaire */}
            <div className="order-1 lg:order-2">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">Demander la Prière</CardTitle>
                  <CardDescription className="text-base">
                    Partagez vos besoins avec nous, nous prierons pour vous
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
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
                      <Label htmlFor="contact">Téléphone / WhatsApp *</Label>
                      <Input
                        id="contact"
                        name="contact"
                        type="tel"
                        value={formData.contact}
                        onChange={handleChange}
                        required
                        placeholder="07 47 88 22 43"
                        className="mt-1.5"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="votre@email.com"
                        className="mt-1.5"
                      />
                    </div>

                    <div>
                      <Label htmlFor="sujet">Sujet de la requête *</Label>
                      <Input
                        id="sujet"
                        name="sujet"
                        value={formData.sujet}
                        onChange={handleChange}
                        required
                        placeholder="Ex: Guérison, délivrance, orientation..."
                        className="mt-1.5"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Votre requête de prière *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Partagez votre besoin de prière..."
                        rows={5}
                        className="mt-1.5"
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Send className="mr-2 h-5 w-5" />
                      Envoyer par WhatsApp
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      Vos informations resteront confidentielles et ne seront utilisées que pour la prière.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Dialogs */}
      <VisiteMissionForm 
        open={visiteDialogOpen} 
        onOpenChange={setVisiteDialogOpen}
        defaultType="visite"
      />
      <VisiteMissionForm 
        open={missionDialogOpen} 
        onOpenChange={setMissionDialogOpen}
        defaultType="mission"
      />
    </div>
  );
};

export default Services;
