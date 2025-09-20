import { useState } from "react";
import { Home, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Home className="text-primary text-2xl mr-3" />
            <span className="text-xl font-bold text-foreground">RealtyFlow Pro</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection("home")}
              className="nav-link text-foreground hover:text-primary transition-colors py-2"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="nav-link text-foreground hover:text-primary transition-colors py-2"
              data-testid="nav-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("services")}
              className="nav-link text-foreground hover:text-primary transition-colors py-2"
              data-testid="nav-services"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection("portfolio")}
              className="nav-link text-foreground hover:text-primary transition-colors py-2"
              data-testid="nav-portfolio"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection("blog")}
              className="nav-link text-foreground hover:text-primary transition-colors py-2"
              data-testid="nav-blog"
            >
              Blog
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="nav-link text-foreground hover:text-primary transition-colors py-2"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" data-testid="button-login">
              Login
            </Button>
            <Button className="bg-accent text-accent-foreground hover:opacity-90" data-testid="button-get-started">
              Get Started
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-4 py-2 space-y-2">
              <button 
                onClick={() => scrollToSection("home")}
                className="block w-full text-left text-foreground hover:text-primary py-2 transition-colors"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="block w-full text-left text-foreground hover:text-primary py-2 transition-colors"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="block w-full text-left text-foreground hover:text-primary py-2 transition-colors"
                data-testid="mobile-nav-services"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("portfolio")}
                className="block w-full text-left text-foreground hover:text-primary py-2 transition-colors"
                data-testid="mobile-nav-portfolio"
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection("blog")}
                className="block w-full text-left text-foreground hover:text-primary py-2 transition-colors"
                data-testid="mobile-nav-blog"
              >
                Blog
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left text-foreground hover:text-primary py-2 transition-colors"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
              <div className="pt-4 border-t border-border">
                <Button className="w-full bg-accent text-accent-foreground mb-2" data-testid="mobile-button-get-started">
                  Get Started
                </Button>
                <Button variant="ghost" className="w-full" data-testid="mobile-button-login">
                  Login
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
