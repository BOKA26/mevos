import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Heart, HandHeart, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Mission = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 drop-shadow-md">Notre Mission</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            MEVOS est une mission évangélique fondée sur la vérité biblique, dédiée à proclamer Jésus-Christ comme l'unique voie du salut
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-l-4 border-l-primary shadow-lg">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed text-foreground mb-4">
                  Notre mission s'articule autour de quatre piliers fondamentaux, enracinés dans les Écritures Saintes. Chaque aspect de notre ministère vise à glorifier Dieu et à manifester Son amour au monde.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Nous croyons fermement que Jésus-Christ est la seule voie du salut, et c'est cette conviction qui guide toutes nos actions et notre service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Les 4 piliers */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12 text-primary">Nos Piliers Fondamentaux</h2>

          <div className="max-w-5xl mx-auto space-y-8">
            {/* Pilier 1: Salut */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Heart className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-4 text-primary">Le Salut des Âmes par la Vérité de l'Évangile</h3>
                    <p className="text-foreground leading-relaxed mb-4">
                      Au cœur de notre mission se trouve l'annonce de la Bonne Nouvelle du salut en Jésus-Christ. Nous proclamons que Dieu a tant aimé le monde qu'il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu'il ait la vie éternelle. Cette vérité transforme des vies et offre l'espérance éternelle à tous ceux qui croient.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Nous enseignons que le salut n'est pas le fruit de nos œuvres, mais un don gratuit de la grâce de Dieu, reçu par la foi en Jésus-Christ. Notre passion est de voir les âmes venir à la connaissance de cette vérité libératrice qui seule peut sauver.
                    </p>
                    <div className="bg-secondary/10 p-4 rounded-lg border-l-4 border-l-secondary">
                      <p className="text-sm italic text-foreground">
                        "Car Dieu a tant aimé le monde qu'il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu'il ait la vie éternelle."
                      </p>
                      <p className="text-sm font-semibold text-secondary mt-2">Jean 3:16</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pilier 2: Délivrance */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <HandHeart className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-4 text-accent">La Délivrance et la Restauration des Âmes</h3>
                    <p className="text-foreground leading-relaxed mb-4">
                      Nous croyons en la puissance libératrice de Jésus-Christ qui brise les chaînes de l'oppression spirituelle, émotionnelle et physique. L'Esprit du Seigneur est sur nous pour annoncer une bonne nouvelle aux malheureux, pour guérir ceux qui ont le cœur brisé, et pour consoler tous les affligés.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Notre ministère de délivrance et de restauration s'étend à tous ceux qui sont dans la souffrance. Nous prions pour les malades, nous intercédons pour ceux qui sont liés, et nous proclamons la liberté en Christ. Chaque âme a une valeur infinie aux yeux de Dieu, et nous nous engageons à les accompagner vers la pleine restauration que Dieu désire pour eux.
                    </p>
                    <div className="bg-secondary/10 p-4 rounded-lg border-l-4 border-l-secondary">
                      <p className="text-sm italic text-foreground">
                        "L'Esprit du Seigneur est sur moi, parce qu'il m'a oint pour annoncer une bonne nouvelle aux pauvres ; Il m'a envoyé pour guérir ceux qui ont le cœur brisé, pour proclamer aux captifs la délivrance, et aux aveugles le recouvrement de la vue, pour renvoyer libres les opprimés."
                      </p>
                      <p className="text-sm font-semibold text-secondary mt-2">Ésaïe 61:1-4</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pilier 3: Action sociale */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <BookOpen className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-4 text-primary">L'Annonce de la Bonne Nouvelle par l'Action Sociale</h3>
                    <p className="text-foreground leading-relaxed mb-4">
                      Notre foi n'est pas une simple profession de bouche, mais une foi vivante qui se manifeste par des œuvres concrètes d'amour et de service. Nous croyons que la foi sans les œuvres est morte, et c'est pourquoi nous nous engageons activement dans l'aide aux nécessiteux, le soutien aux familles en difficulté, et l'accompagnement social de notre communauté.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      En servant nos frères et sœurs dans le besoin, nous démontrons l'amour de Christ de manière tangible. Que ce soit par des visites, des dons, du conseil, ou simplement une présence compatissante, nous cherchons à être les mains et les pieds de Jésus dans notre société. Notre action sociale est le reflet visible de notre foi invisible.
                    </p>
                    <div className="bg-secondary/10 p-4 rounded-lg border-l-4 border-l-secondary">
                      <p className="text-sm italic text-foreground">
                        "Mes frères, que sert-il à quelqu'un de dire qu'il a la foi, s'il n'a pas les œuvres ? La foi peut-elle le sauver ? [...] Il en est ainsi de la foi : si elle n'a pas les œuvres, elle est morte en elle-même."
                      </p>
                      <p className="text-sm font-semibold text-secondary mt-2">Jacques 2:14-22</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pilier 4: Intercession */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Globe className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-4 text-accent">L'Intercession en Faveur des Nations</h3>
                    <p className="text-foreground leading-relaxed mb-4">
                      Nous avons été appelés non seulement à proclamer l'Évangile localement, mais aussi à intercéder pour les nations. Notre vision s'étend au-delà des frontières de notre communauté immédiate pour embrasser la mission universelle de l'Église. Nous prions pour les dirigeants, pour la paix, pour le réveil spirituel, et pour que la connaissance de la gloire de Dieu remplisse la terre.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Dieu nous a établis comme des sentinelles spirituelles, appelés à arracher, à démolir, à bâtir et à planter par la prière et la Parole. Nous prenons au sérieux notre responsabilité d'intercéder pour notre nation, la Côte d'Ivoire, et pour toutes les nations de la terre, afin que le règne de Dieu s'établisse et que Sa volonté soit faite.
                    </p>
                    <div className="bg-secondary/10 p-4 rounded-lg border-l-4 border-l-secondary">
                      <p className="text-sm italic text-foreground">
                        "Regarde, je t'établis aujourd'hui sur les nations et sur les royaumes, pour que tu arraches et que tu démolisses, pour que tu ruines et que tu détruises, pour que tu bâtisses et que tu plantes."
                      </p>
                      <p className="text-sm font-semibold text-secondary mt-2">Jérémie 1:10</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0 shadow-xl">
            <CardContent className="p-12 text-center">
              <h2 className="mb-6 drop-shadow-md">Rejoignez-nous pour Prier, Servir et Grandir en Christ</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                Que vous cherchiez le salut, la délivrance, ou que vous souhaitiez vous engager dans le service, vous avez votre place parmi nous. Ensemble, avançons dans la foi et dans l'amour de Christ.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/services">Découvrir nos services</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <Link to="/contact">Nous contacter</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Mission;
