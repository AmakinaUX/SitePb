import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-amakina.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle hash scrolling after navigation
  useEffect(() => {
    if (!location.hash || !isHomePage) return;

    const id = location.hash.replace("#", "");
    const behavior: ScrollBehavior =
      (location.state as { scrollBehavior?: ScrollBehavior } | null)?.scrollBehavior ??
      "smooth";

    // Wait for the home page sections to be mounted
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior });
    });
  }, [location.hash, isHomePage, location.state]);

  const handleNavClick = (sectionId: string) => {
    const id = sectionId.replace("#", "");
    if (isHomePage) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`, { state: { scrollBehavior: "auto" } });
    }
  };

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "À propos" },
    { href: "#expertise", label: "Expertise" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-card py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {isHomePage ? (
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center"
          >
            <img
              src={logo}
              alt="Amakina - Automatisme et Robotique Industrielle"
              className="h-10 md:h-12 w-auto"
            />
          </button>
        ) : (
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Amakina - Automatisme et Robotique Industrielle"
              className="h-10 md:h-12 w-auto"
            />
          </Link>
        )}

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`text-sm font-medium transition-colors duration-300 hover:text-primary ${
                isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              {link.label}
            </button>
          ))}
          <Button 
            variant={isScrolled || !isHomePage ? "default" : "hero"} 
            size="lg"
            onClick={() => handleNavClick('#contact')}
          >
            Demander un devis
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"} size={24} />
          ) : (
            <Menu className={isScrolled || !isHomePage ? "text-foreground" : "text-primary-foreground"} size={24} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-card shadow-card animate-slide-up">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                className="text-foreground text-lg font-medium py-2 hover:text-primary transition-colors text-left"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleNavClick(link.href);
                }}
              >
                {link.label}
              </button>
            ))}
            <Button 
              variant="default" 
              size="lg" 
              className="mt-4"
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleNavClick('#contact');
              }}
            >
              Demander un devis
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
