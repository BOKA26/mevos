import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Users, BookOpen, HandHeart, Volume2, PhoneCall } from "lucide-react";
import heroImage from "@/assets/hero-mevos.jpg";

const VERSETS = [
  ["Car Dieu a tant aimé le monde qu'il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu'il ait la vie éternelle.", "Jean 3:16"],
  ["L'Éternel est mon berger : je ne manquerai de rien.", "Psaume 23:1"],
  ["Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos.", "Matthieu 11:28"],
  ["Je puis tout par celui qui me fortifie.", "Philippiens 4:13"],
  ["Je suis le chemin, la vérité, et la vie. Nul ne vient au Père que par moi.", "Jean 14:6"],
  ["Le secours me vient de l'Éternel, qui a fait les cieux et la terre.", "Psaume 121:2"],
  ["Dieu est pour nous un refuge et un appui, un secours qui ne manque jamais dans la détresse.", "Psaume 46:2"],
];

const Accueil = () => {
  // Un verset par jour, le même pour tous les visiteurs
  const [verset, reference] = VERSETS[Math.floor(Date.now() / 86400000) % VERSETS.length];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Bible ouverte avec lumière divine"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="mb-6 drop-shadow-lg">
            Jésus-Christ, la Voie du Salut
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            Annoncer l'Évangile, délivrer et restaurer les vies, servir par l'amour
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="hero">
              <Link to="/services">
                <Volume2 className="mr-2 h-5 w-5" />
                Écouter un message
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/services#priere">
                <HandHeart className="mr-2 h-5 w-5" />
                Demander la prière
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Verset du jour */}
      <section className="py-12 bg-primary/5">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto border-l-4 border-l-primary shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-primary">Verset du jour</CardTitle>
            </CardHeader>
            <CardContent>
              <blockquote className="text-center italic text-lg leading-relaxed text-foreground">
                « {verset} »
              </blockquote>
              <p className="text-center mt-4 font-semibold text-primary">{reference}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Nos piliers */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-primary">Bienvenue à MEVOS</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez notre mission et nos services pour vous accompagner dans votre cheminement spirituel
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-primary">
              <CardHeader>
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Heart className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-xl">Notre Mission</CardTitle>
                <CardDescription className="text-base">
                  Annoncer la Bonne Nouvelle du salut en Jésus-Christ
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nous proclamons l'Évangile de Jésus-Christ avec passion, en délivrant et en restaurant les âmes par la puissance de Dieu.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/mission">Découvrir notre mission</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Services */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-accent">
              <CardHeader>
                <div className="h-14 w-14 bg-accent/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Users className="h-7 w-7 text-accent" />
                </div>
                <CardTitle className="text-xl">Nos Services</CardTitle>
                <CardDescription className="text-base">
                  Cultes, prières, études bibliques et soutien
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Rejoignez nos cultes, participez aux prières de délivrance, et bénéficiez de notre accompagnement spirituel et social.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/services">Voir nos services</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Équipe */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-secondary">
              <CardHeader>
                <div className="h-14 w-14 bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <BookOpen className="h-7 w-7 text-secondary" />
                </div>
                <CardTitle className="text-xl">Notre Équipe</CardTitle>
                <CardDescription className="text-base">
                  Des serviteurs dévoués au service de Christ
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Rencontrez notre équipe pastorale et nos responsables de ministères, tous engagés à vous servir avec humilité.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/equipe">Rencontrer l'équipe</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 drop-shadow-md">Il y a une place pour vous ici</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Que vous cherchiez la vérité, que vous ayez besoin de prière, ou que vous souhaitiez simplement nous rencontrer, vous êtes les bienvenus dans notre communauté.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/services">
                <Users className="mr-2 h-5 w-5" />
                Rejoindre un culte
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/contact">
                <PhoneCall className="mr-2 h-5 w-5" />
                Nous écrire
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Accueil;
