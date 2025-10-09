// Header component with authentication
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Phone, Mail, User, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/mevos-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      checkAuth();
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);

    if (user) {
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id);
      
      setIsAdmin(roles?.some(r => r.role === "admin") ?? false);
    } else {
      setIsAdmin(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Mission", path: "/mission" },
    { name: "Services", path: "/services" },
    { name: "Équipe", path: "/equipe" },
    { name: "Contact", path: "/contact" },
    { name: "FAQ", path: "/faq" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      {/* Top Bar avec coordonnées */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <a href="tel:0747882243" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
              <Phone className="h-3.5 w-3.5" />
              <span>07 47 88 22 43</span>
            </a>
            <span className="hidden sm:inline">•</span>
            <a href="tel:0141634993" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
              <Phone className="h-3.5 w-3.5" />
              <span>01 41 63 49 93</span>
            </a>
          </div>
          <a href="mailto:mevosmission@gmail.com" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
            <Mail className="h-3.5 w-3.5" />
            <span>mevosmission@gmail.com</span>
          </a>
        </div>
      </div>

      {/* Navigation principale */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            {/* Menu Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Logo et nom */}
            <Link to="/" className="flex items-center gap-3 group">
              <img src={logo} alt="Logo MEVOS" className="h-12 w-12 transition-transform group-hover:scale-105" />
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-foreground leading-tight">MEVOS</h1>
                <p className="text-xs text-muted-foreground">Mission Evangelique La Voie du Salut</p>
              </div>
            </Link>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive(link.path)
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:text-primary hover:bg-muted"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Button asChild variant="outline" size="sm">
              <Link to="/contact">Nous contacter</Link>
            </Button>
            
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <User className="h-4 w-4 mr-2" />
                    Mon compte
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profil" className="cursor-pointer">
                      <User className="h-4 w-4 mr-2" />
                      Mon profil
                    </Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="cursor-pointer">
                        <Shield className="h-4 w-4 mr-2" />
                        Administration
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                    Déconnexion
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="outline" size="sm">
                <Link to="/auth">Connexion</Link>
              </Button>
            )}
            
            <Button asChild variant="hero" size="sm">
              <Link to="/services#priere">Demander la prière</Link>
            </Button>
          </div>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg font-medium transition-all ${
                  isActive(link.path)
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 space-y-2">
              <Button asChild variant="outline" className="w-full" onClick={() => setIsMenuOpen(false)}>
                <Link to="/contact">Nous contacter</Link>
              </Button>
              
              {isAuthenticated ? (
                <>
                  <Button asChild variant="outline" className="w-full" onClick={() => setIsMenuOpen(false)}>
                    <Link to="/profil">
                      <User className="h-4 w-4 mr-2" />
                      Mon profil
                    </Link>
                  </Button>
                  {isAdmin && (
                    <Button asChild variant="outline" className="w-full" onClick={() => setIsMenuOpen(false)}>
                      <Link to="/admin">
                        <Shield className="h-4 w-4 mr-2" />
                        Administration
                      </Link>
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleLogout();
                    }}
                  >
                    Déconnexion
                  </Button>
                </>
              ) : (
                <Button asChild variant="outline" className="w-full" onClick={() => setIsMenuOpen(false)}>
                  <Link to="/auth">Connexion</Link>
                </Button>
              )}
              
              <Button asChild variant="hero" className="w-full" onClick={() => setIsMenuOpen(false)}>
                <Link to="/services#priere">Demander la prière</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
