import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Heart } from "lucide-react";
import logo from "@/assets/mevos-logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* À propos */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Logo MEVOS" className="h-10 w-10" />
              <div>
                <h3 className="font-bold text-lg text-foreground">MEVOS</h3>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Mission Evangelique La Voie du Salut - Annoncer l'Évangile, délivrer et restaurer les vies, servir par l'amour de Christ.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/mission" className="text-muted-foreground hover:text-primary transition-colors">
                  Notre Mission
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/equipe" className="text-muted-foreground hover:text-primary transition-colors">
                  Notre Équipe
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-muted-foreground hover:text-primary transition-colors">
                  Questions fréquentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Nos Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Culte dominical</li>
              <li>Études bibliques</li>
              <li>Prières et délivrance</li>
              <li>Soutien social</li>
              <li>Jeunesse et familles</li>
              <li>Évangélisation</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contactez-nous</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <div>
                  <a href="tel:0747882243" className="hover:text-primary transition-colors block">
                    07 47 88 22 43
                  </a>
                  <a href="tel:0141634993" className="hover:text-primary transition-colors block">
                    01 41 63 49 93
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <a href="mailto:mevosmission@gmail.com" className="hover:text-primary transition-colors">
                  mevosmission@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>Côte d'Ivoire</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p className="flex items-center gap-1">
            © {new Date().getFullYear()} MEVOS - Mission Evangelique La Voie du Salut. Tous droits réservés.
          </p>
          <p className="flex items-center gap-1">
            Fait avec <Heart className="h-3.5 w-3.5 text-primary fill-primary" /> pour la gloire de Dieu
          </p>
        </div>

        {/* Mentions légales */}
        <div className="mt-4 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <Link to="/mentions-legales" className="hover:text-primary transition-colors">
              Mentions légales
            </Link>
            <span>•</span>
            <Link to="/politique-confidentialite" className="hover:text-primary transition-colors">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
