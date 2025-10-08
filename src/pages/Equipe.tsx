import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Music, Heart, BookOpen, HandHeart, Globe } from "lucide-react";
import pastorImage from "@/assets/pastor-placeholder.jpg";

const Equipe = () => {
  const teamMembers = [
    {
      name: "Pasteur Principal",
      role: "Direction pastorale",
      image: pastorImage,
      description: "Serviteur de Dieu appelé à conduire le troupeau avec humilité et amour",
    },
    {
      name: "Ancien responsable",
      role: "Conseil et direction",
      description: "Sage et guide spirituel au service de la communauté",
    },
    {
      name: "Responsable jeunesse",
      role: "Ministère de la jeunesse",
      description: "Accompagnement et formation de la jeune génération",
    },
    {
      name: "Responsable louange",
      role: "Ministère de la musique",
      description: "Direction de la louange et de l'adoration",
    },
    {
      name: "Responsable intercession",
      role: "Ministère de la prière",
      description: "Coordination des temps de prière et d'intercession",
    },
    {
      name: "Responsable social",
      role: "Action sociale",
      description: "Organisation du soutien aux familles et personnes dans le besoin",
    },
  ];

  const ministries = [
    {
      icon: Music,
      title: "Louange et Adoration",
      description: "Un ministère dédié à la glorification de Dieu par la musique et le chant",
    },
    {
      icon: Heart,
      title: "Intercession",
      description: "Des intercesseurs engagés dans la prière pour l'église et les nations",
    },
    {
      icon: BookOpen,
      title: "Enseignement",
      description: "Formation biblique et discipleship pour tous les âges",
    },
    {
      icon: HandHeart,
      title: "Action Sociale",
      description: "Service pratique auprès des nécessiteux et des familles",
    },
    {
      icon: Users,
      title: "Jeunesse",
      description: "Accompagnement spirituel et activités pour les jeunes",
    },
    {
      icon: Globe,
      title: "Évangélisation",
      description: "Annonce de l'Évangile dans notre communauté et au-delà",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 drop-shadow-md">Notre Équipe</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Des serviteurs dévoués au service de Christ et de Son Église
          </p>
        </div>
      </section>

      {/* Vision pastorale */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-l-4 border-l-primary shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Notre Vision Pastorale</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-lg leading-relaxed text-foreground">
                  À MEVOS, notre leadership est fondé sur le modèle du serviteur. Nous croyons que diriger, c'est d'abord servir, à l'image de Jésus-Christ qui est venu non pour être servi, mais pour servir.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Notre équipe pastorale et nos responsables de ministères sont appelés à équiper les saints pour l'œuvre du ministère, à édifier le corps de Christ, et à conduire chacun dans une relation toujours plus profonde avec Dieu. Nous sommes des bergers au service du Grand Berger, guidant le troupeau avec amour, patience et intégrité.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Ensemble, nous formons une équipe unie dans la vision de voir des vies transformées par la puissance de l'Évangile, des âmes délivrées par la grâce de Dieu, et une église vivante qui rayonne la lumière de Christ dans notre génération.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-primary">Leadership et Responsables</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Rencontrez ceux que Dieu a établis pour servir et guider notre communauté
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 text-center">
                <CardContent className="p-6">
                  {member.image ? (
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all">
                      <Users className="h-16 w-16 text-primary" />
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-foreground mb-2">{member.name}</h3>
                  <p className="text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ministères */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-primary">Nos Ministères</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Différents dons, un même Esprit - des ministères au service de l'Église
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {ministries.map((ministry, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <ministry.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{ministry.title}</CardTitle>
                  <CardDescription>{ministry.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 drop-shadow-md">Servir Ensemble</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Dieu a donné à chacun des talents et des dons pour l'édification de Son Église. Si vous sentez l'appel à servir dans l'un de nos ministères, nous serions heureux d'échanger avec vous et de vous accompagner dans votre engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:mevosmission@gmail.com?subject=Intéressé(e) par le service"
              className="inline-flex items-center justify-center gap-2 h-14 px-10 bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl text-base"
            >
              Nous écrire
            </a>
            <a
              href="tel:0747882243"
              className="inline-flex items-center justify-center gap-2 h-14 px-10 bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-lg font-semibold transition-all text-base"
            >
              Nous appeler
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Equipe;
