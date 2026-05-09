import { Link, useLocation } from "react-router-dom";
import { CreditCard, FileText, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/BrandLogo";

const Header = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="text-primary transition-transform duration-300 hover:scale-[1.01]">
          <BrandLogo compact />
        </Link>

        <nav className="flex items-center gap-1">
          <Button
            variant={location.pathname === "/" ? "secondary" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/" className="gap-1.5">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Início</span>
            </Link>
          </Button>
          <Button
            variant={location.pathname === "/planos" ? "secondary" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/planos" className="gap-1.5">
              <CreditCard className="h-4 w-4" />
              <span className="hidden sm:inline">Planos</span>
            </Link>
          </Button>
          <Button
            variant={location.pathname === "/modelos" ? "secondary" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/modelos" className="gap-1.5">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Modelos</span>
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
