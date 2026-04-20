import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import persolyLogo from "@/assets/persoly-logo.png";

const navLinks = [
{ to: "/", label: "Home" },

{ to: "/solutions", label: "Business Solutions" }];


const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between h-20 md:px-8 px-[3px]">
        <Link to="/" className="flex items-center gap-3">
          <img alt="Persoly" className="h-14 w-14 object-contain" src="/lovable-uploads/0d5c30b7-bb6c-43b2-8c53-674cb29dd12d.png" />
          <span className="font-heading text-3xl font-bold tracking-tight text-foreground">Persoly</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
          <Link
            key={link.to}
            to={link.to}
            className={`text-sm font-medium transition-colors hover:text-primary ${
            location.pathname === link.to ? "text-primary" : "text-muted-foreground"}`
            }>
            
              {link.label}
            </Link>
          )}
          <Link
            to="/contact"
            className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
            Take the Assessment
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu">
          
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen &&
      <div className="md:hidden bg-background border-b border-border px-4 pb-4 space-y-3">
          {navLinks.map((link) =>
        <Link
          key={link.to}
          to={link.to}
          onClick={() => setMobileOpen(false)}
          className={`block py-2 text-sm font-medium ${
          location.pathname === link.to ? "text-primary" : "text-muted-foreground"}`
          }>
          
              {link.label}
            </Link>
        )}
          <Link
          to="/contact"
          onClick={() => setMobileOpen(false)}
          className="block text-center px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
            Take the Assessment
          </Link>
        </div>
      }
    </nav>);

};

export default Navbar;