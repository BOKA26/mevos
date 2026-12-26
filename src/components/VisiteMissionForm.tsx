import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { proposerWhatsApp } from "@/lib/whatsapp";
import { supabase } from "@/integrations/supabase/client";
import { Send } from "lucide-react";

const formSchema = z.object({
  nom: z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  telephone: z.string().trim().min(8, "Numéro de téléphone invalide").max(20),
  type_demande: z.enum(["visite", "mission"]),
  message: z.string().trim().max(1000, "Le message ne doit pas dépasser 1000 caractères").optional(),
});

type FormData = z.infer<typeof formSchema>;

interface VisiteMissionFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultType?: "visite" | "mission";
}

const VisiteMissionForm = ({ open, onOpenChange, defaultType = "visite" }: VisiteMissionFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nom: "",
      email: "",
      telephone: "",
      type_demande: defaultType,
      message: "",
    },
  });

  const typeDemande = watch("type_demande");

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("demandes_visite_mission").insert({
        nom: data.nom,
        email: data.email,
        telephone: data.telephone,
        type_demande: data.type_demande,
        message: data.message || null,
      });

      if (error) throw error;

      toast.success(
        data.type_demande === "visite"
          ? "Votre demande de visite a été envoyée. Nous vous contactons bientôt !"
          : "Votre demande de participation aux missions a été envoyée. Que Dieu vous bénisse !"
      );
      reset();
      onOpenChange(false);
    } catch (error) {
      console.error("Error submitting form:", error);
      proposerWhatsApp([`Bonjour, je suis ${data.nom}.`, data.type_demande === "visite" ? "Je demande une visite." : "Je souhaite participer aux missions.", data.message, `Téléphone : ${data.telephone}`, `E-mail : ${data.email}`]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">
            {typeDemande === "visite" ? "Demander une Visite" : "Participer aux Missions"}
          </DialogTitle>
          <DialogDescription>
            {typeDemande === "visite"
              ? "Remplissez ce formulaire pour demander une visite de notre équipe"
              : "Remplissez ce formulaire pour vous engager dans nos missions d'évangélisation"}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="type_demande">Type de demande *</Label>
            <RadioGroup
              value={typeDemande}
              onValueChange={(value) => setValue("type_demande", value as "visite" | "mission")}
              className="mt-2 space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="visite" id="visite" />
                <Label htmlFor="visite" className="font-normal cursor-pointer">
                  Demande de visite
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mission" id="mission" />
                <Label htmlFor="mission" className="font-normal cursor-pointer">
                  Participation aux missions
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label htmlFor="nom">Nom complet *</Label>
            <Input
              id="nom"
              {...register("nom")}
              placeholder="Votre nom"
              className="mt-1.5"
            />
            {errors.nom && (
              <p className="text-sm text-destructive mt-1">{errors.nom.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="votre@email.com"
              className="mt-1.5"
            />
            {errors.email && (
              <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="telephone">Téléphone / WhatsApp *</Label>
            <Input
              id="telephone"
              type="tel"
              {...register("telephone")}
              placeholder="07 47 88 22 43"
              className="mt-1.5"
            />
            {errors.telephone && (
              <p className="text-sm text-destructive mt-1">{errors.telephone.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="message">Message (optionnel)</Label>
            <Textarea
              id="message"
              {...register("message")}
              placeholder={
                typeDemande === "visite"
                  ? "Décrivez votre situation ou vos besoins..."
                  : "Parlez-nous de votre motivation à participer aux missions..."
              }
              rows={4}
              className="mt-1.5"
            />
            {errors.message && (
              <p className="text-sm text-destructive mt-1">{errors.message.message}</p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              disabled={isSubmitting}
            >
              Annuler
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              <Send className="mr-2 h-4 w-4" />
              {isSubmitting ? "Envoi..." : "Envoyer"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default VisiteMissionForm;
