import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, Phone, Mail } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      question: "Qui est Jésus-Christ pour nous ?",
      answer: "Jésus-Christ est le Fils de Dieu, le Sauveur du monde, et l'unique voie vers le salut éternel. Nous croyons qu'il est mort sur la croix pour nos péchés et qu'il est ressuscité pour notre justification. Il est la pierre angulaire de notre foi et le centre de notre message. Par lui seul, nous avons la vie éternelle et la réconciliation avec Dieu le Père.",
      link: "/mission",
      linkText: "En savoir plus sur notre mission",
    },
    {
      question: "Comment se déroule un culte à MEVOS ?",
      answer: "Nos cultes commencent par un temps de louange et d'adoration où nous chantons des cantiques pour glorifier Dieu. Ensuite, nous avons un moment de prière collective, suivi de la prédication de la Parole de Dieu par notre pasteur ou un serviteur désigné. Le culte se termine par des annonces, des témoignages, et une prière de bénédiction. Tout le monde est bienvenu, que vous soyez chrétien depuis longtemps ou que vous découvriez la foi pour la première fois. L'ambiance est chaleureuse, accueillante et centrée sur Christ.",
      link: "/services",
      linkText: "Voir nos services et horaires",
    },
    {
      question: "Pourquoi prions-nous pour la délivrance et la restauration ?",
      answer: "Nous croyons que Jésus-Christ est venu pour délivrer les captifs et restaurer ce qui a été brisé. Beaucoup de personnes souffrent d'oppressions spirituelles, de liens émotionnels, de traumatismes ou de maladies. La Bible nous enseigne que par le nom de Jésus et par la puissance du Saint-Esprit, nous pouvons recevoir la guérison, la délivrance et la restauration complète. Nous prions avec foi, sachant que Dieu est puissant pour transformer toute situation et apporter la liberté.",
      link: "/services#priere",
      linkText: "Demander une prière de délivrance",
    },
    {
      question: "Quel est notre rapport à l'action sociale ?",
      answer: "Nous croyons fermement que la foi sans les œuvres est morte (Jacques 2:14-22). C'est pourquoi nous ne nous contentons pas de prêcher l'Évangile en paroles, mais nous le vivons aussi par des actes concrets d'amour et de service. Nous visitons les malades, soutenons les familles en difficulté, aidons les nécessiteux, et nous impliquons dans notre communauté. L'action sociale n'est pas séparée de notre mission spirituelle, elle en est une expression tangible.",
      link: "/mission",
      linkText: "Découvrir notre vision de l'action sociale",
    },
    {
      question: "Comment puis-je demander la prière ?",
      answer: "Vous pouvez demander la prière de plusieurs façons : en remplissant le formulaire de requête de prière sur notre site web, en nous appelant directement par téléphone, en nous écrivant par email, ou en nous contactant via WhatsApp. Vous pouvez également venir nous voir lors de nos cultes ou de nos sessions de prière. Tous vos besoins de prière sont importants pour nous, et nous nous engageons à intercéder fidèlement pour vous. Vos informations restent strictement confidentielles.",
      link: "/services#priere",
      linkText: "Remplir le formulaire de prière",
    },
    {
      question: "Comment devenir membre de MEVOS ?",
      answer: "Devenir membre de MEVOS commence par une décision personnelle de suivre Jésus-Christ comme Seigneur et Sauveur. Si vous avez accepté Christ dans votre vie et que vous souhaitez vous engager dans notre communauté, nous vous encourageons à participer régulièrement à nos cultes, à suivre nos études bibliques, et à vous impliquer dans la vie de l'église. Pour officialiser votre adhésion, vous pouvez contacter notre équipe pastorale qui vous accompagnera dans les prochaines étapes, incluant le baptême d'eau si ce n'est pas encore fait.",
      link: "/contact",
      linkText: "Nous contacter pour devenir membre",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent to-accent/80 text-accent-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 bg-accent-foreground/20 rounded-full flex items-center justify-center">
              <HelpCircle className="h-10 w-10" />
            </div>
          </div>
          <h1 className="mb-6 drop-shadow-md">Questions Fréquentes</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Trouvez des réponses claires à vos questions sur notre église, nos croyances et nos pratiques
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-lg px-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-5">
                    <span className="font-semibold text-lg text-foreground pr-4">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5 pt-2">
                    <p className="mb-4">{faq.answer}</p>
                    {faq.link && (
                      <Link
                        to={faq.link}
                        className="inline-flex items-center text-primary hover:underline font-medium text-sm"
                      >
                        {faq.linkText} →
                      </Link>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Encore des questions */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto shadow-xl">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="mb-4 text-primary">Vous avez d'autres questions ?</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                N'hésitez pas à nous contacter directement. Notre équipe se fera un plaisir de vous répondre et de vous accompagner dans votre démarche spirituelle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="default">
                  <Link to="/contact">
                    <Mail className="mr-2 h-5 w-5" />
                    Nous écrire
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="tel:0747882243">
                    <Phone className="mr-2 h-5 w-5" />
                    Nous appeler
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
